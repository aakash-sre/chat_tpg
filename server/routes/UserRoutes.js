import express from "express";
import { registerUser, loginUser, getUser, getPublishedImages,} from "../controllers/UserController.js";
import { protect } from "../middlewares/auth.js";


const userRouter = express.Router();

// there are three api defined following

// Register
userRouter.post("/register", registerUser);

// Login
userRouter.post("/login", loginUser);
userRouter.get("/data", protect, getUser);
userRouter.get("/published-images",getPublishedImages);

export default userRouter;