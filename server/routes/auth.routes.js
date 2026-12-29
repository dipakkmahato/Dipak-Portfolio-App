// import express from 'express';
// import { loginUser, registerUser, testingApi } from '../controllers/auth.controllers.js';
// const authRouter = express.Router();

// authRouter.get("/test", testingApi);
// authRouter.post("/register", registerUser);
// authRouter.post("/login", loginUser);

// export default authRouter;

import express from 'express';
import { loginUser, testingApi } from '../controllers/auth.controllers.js';

const authRouter = express.Router();

authRouter.get('/test', testingApi);
authRouter.post('/login', loginUser);

// Public registration completely blocked
authRouter.post('/register', (req, res) => {
  return res.status(403).json({
    success: false,
    message: 'Registration is disabled. Admin access only.',
  });
});

export default authRouter;