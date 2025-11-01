import express from "express";
import { signup, login, logout } from "../controllers/auth.controller";

const router = express.Router();

router.use("/signup", signup);
router.use("/login", login);
router.use("/logout", logout);

export default router;
