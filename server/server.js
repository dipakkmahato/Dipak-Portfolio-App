import dotenv from "dotenv";
dotenv.config();

import express from "express"
import mongoose from "mongoose";
import cors from "cors"
import connectDb from "./config/mongodb.js";
import authRouter from "./routes/auth.routes.js";
import userRouter from "./routes/user.routes.js";
import skillRouter from "./routes/skill.routes.js";
import projectRouter from "./routes/project.routes.js";
const app = express();
const port = process.env.PORT || 5000;

//Middlewares
app.use(
    cors({
        origin: ["http://localhost:5173", "https://dipak-singh-psi.vercel.app"]
    }),
);
app.use(express.json());
app.use(express.urlencoded({extended: true}));
connectDb();


//routes
app.get("/", (req, res) => {
    res.send('Api working fine!')
});
app.use("/api/auth", authRouter);
app.use('/api/user' , userRouter)
app.use("/api/skill", skillRouter);
app.use("/api/project" , projectRouter);

if (process.env.NODE_ENV === "development") {
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
}
export default app

