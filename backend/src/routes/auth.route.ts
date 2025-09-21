import { Router } from "express";
import { signupController } from "../controllers/auth.controller.js";

const authRoutes = Router();

authRoutes.post("/signup", signupController);

export default authRoutes;
