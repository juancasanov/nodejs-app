import express from "express";
import { authController, userController } from "../controllers";

export const router = express.Router();

router.post("/login", authController.login)