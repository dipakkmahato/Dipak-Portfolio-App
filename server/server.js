// import dotenv from "dotenv";
// dotenv.config();

// import express from "express"
// import mongoose from "mongoose";
// import cors from "cors"
// import connectDb from "./config/mongodb.js";
// import authRouter from "./routes/auth.routes.js";
// import userRouter from "./routes/user.routes.js";
// import skillRouter from "./routes/skill.routes.js";
// import projectRouter from "./routes/project.routes.js";
// import experienceRouter from "./routes/experience.routes.js";
// import educationRouter from "./routes/education.routes.js";
// import serviceRouter from "./routes/service.routes.js";
// import reviewRouter from "./routes/review.routes.js";
// const app = express();
// const port = process.env.PORT || 5000;

// //Middlewares
// app.use(
//     cors({
//         origin: ["http://localhost:5173", "https://dipak-singh-psi.vercel.app"]
//     }),
// );
// app.use(express.json());
// app.use(express.urlencoded({extended: true}));
// connectDb();


// //routes
// app.get("/", (req, res) => {
//     res.send('Api working fine!')
// });
// app.use("/api/auth", authRouter);
// app.use('/api/user' , userRouter)
// app.use("/api/skill", skillRouter);
// app.use("/api/project" , projectRouter);
// app.use("/api/experience", experienceRouter);
// app.use("/api/education", educationRouter);
// app.use("/api/service", serviceRouter);
// app.use("/api/review", reviewRouter);

// if (process.env.NODE_ENV === "development") {
// app.listen(port, () => {
//     console.log(`Server is running on port ${port}`);
// });
// }
// export default app


// import dotenv from "dotenv";
// dotenv.config();

// import express from "express";
// import mongoose from "mongoose";
// import cors from "cors";

// import connectDb from "./config/mongodb.js";

// import authRouter from "./routes/auth.routes.js";
// import userRouter from "./routes/user.routes.js";
// import skillRouter from "./routes/skill.routes.js";
// import projectRouter from "./routes/project.routes.js";
// import experienceRouter from "./routes/experience.routes.js";
// import educationRouter from "./routes/education.routes.js";
// import serviceRouter from "./routes/service.routes.js";
// import reviewRouter from "./routes/review.routes.js";

// const app = express();
// const port = process.env.PORT || 5000;

// // Allowed frontend domains
// const allowedOrigins = [
//   "http://localhost:5173",
//   "https://dipaksingh.vercel.app",
//   "https://dipak-singh-psi.vercel.app",
// ];

// // Middlewares
// app.use(
//   cors({
//     origin: (origin, callback) => {
//       if (!origin || allowedOrigins.includes(origin)) {
//         callback(null, true);
//       } else {
//         console.error("CORS blocked origin:", origin);
//         callback(new Error("Not allowed by CORS"));
//       }
//     },
//     methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
//     allowedHeaders: ["Content-Type", "Authorization"],
//     credentials: true,
//   })
// );

// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// // Database connection
// connectDb();

// // Routes
// app.get("/", (req, res) => {
//   res.send("Api working fine!");
// });

// app.use("/api/auth", authRouter);
// app.use("/api/user", userRouter);
// app.use("/api/skill", skillRouter);
// app.use("/api/project", projectRouter);
// app.use("/api/experience", experienceRouter);
// app.use("/api/education", educationRouter);
// app.use("/api/service", serviceRouter);
// app.use("/api/review", reviewRouter);

// // Local development
// if (process.env.NODE_ENV === "development") {
//   app.listen(port, () => {
//     console.log(`Server is running on port ${port}`);
//   });
// }

// export default app;


import dotenv from "dotenv";
dotenv.config();

import express from "express";
import mongoose from "mongoose";
import cors from "cors";

import connectDb from "./config/mongodb.js";

import authRouter from "./routes/auth.routes.js";
import userRouter from "./routes/user.routes.js";
import skillRouter from "./routes/skill.routes.js";
import projectRouter from "./routes/project.routes.js";
import experienceRouter from "./routes/experience.routes.js";
import educationRouter from "./routes/education.routes.js";
import serviceRouter from "./routes/service.routes.js";
import reviewRouter from "./routes/review.routes.js";

const app = express();
const port = process.env.PORT || 5000;

// Allowed frontend domains
const allowedOrigins = [
  "http://localhost:5173",
  "https://dipaksingh.vercel.app",
  "https://dipak-singh-psi.vercel.app",
  "https://www.dipaksingh.com.np",
  "https://dipaksingh.com.np",
];

// Middlewares
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        console.error("CORS blocked origin:", origin);
        callback(new Error("Not allowed by CORS"));
      }
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database connection
connectDb();

// Routes
app.get("/", (req, res) => {
  res.send("Api working fine!");
});

app.use("/api/auth", authRouter);
app.use("/api/user", userRouter);
app.use("/api/skill", skillRouter);
app.use("/api/project", projectRouter);
app.use("/api/experience", experienceRouter);
app.use("/api/education", educationRouter);
app.use("/api/service", serviceRouter);
app.use("/api/review", reviewRouter);

// Local development
if (process.env.NODE_ENV === "development") {
  app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });
}

export default app;