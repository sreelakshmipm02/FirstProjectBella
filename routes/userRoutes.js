import express from "express";
import { signupPage,sendSignupOtp,verifySignupOtp } from "../controllers/usercontroller.js";
import { loginPage, loginSubmit } from "../controllers/usercontroller.js";

const router = express.Router();

router.get("/signup", signupPage);
router.post("/send-signup-otp",sendSignupOtp);
router.post("/verify-signup-otp", verifySignupOtp);

router.get("/login", loginPage);
router.post("/login", loginSubmit);


export default router;
