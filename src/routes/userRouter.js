import express from "express";
import { registerUser, userLogIn } from "../controllers/userController.js";

const userRoute = express.Router()

userRoute.post("/register", registerUser);
userRoute.post("/login", userLogIn);

export default userRoute;