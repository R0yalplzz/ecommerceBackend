import { Router } from "express";
import {
  loginUserController,
  registerUserController,
} from "../controller/authController.js";

const authRoutes = Router();

authRoutes
  .route("/register")

  .post(registerUserController);

authRoutes

  .route("/login")

  .post(loginUserController);

export default authRoutes;
