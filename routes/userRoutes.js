import express from "express";
import { signupPage,signupUser } from "../controllers/userController.js";

const router = express.Router();

router.get("/signup", signupPage);
router.post("/signup", signupUser);

export default router;
