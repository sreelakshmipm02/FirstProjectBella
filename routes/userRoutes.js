import express from "express";
import passport from "passport";

import { signupPage, sendSignupOtp, verifySignupOtp } from "../controllers/usercontroller.js";
import { loginPage, loginSubmit } from "../controllers/usercontroller.js";

const router = express.Router();
//signup
router.get("/signup", signupPage);
router.post("/send-signup-otp", sendSignupOtp);
router.post("/verify-signup-otp", verifySignupOtp);

//login
router.get("/login", loginPage);
router.post("/login", loginSubmit);

// Google login
router.get("/auth/google",
    passport.authenticate("google", { scope: ["profile", "email"] })
);

// Google callback
router.get("/auth/google/callback",
    passport.authenticate("google", {
        successRedirect: "/",
        failureRedirect: "/login"
    })
);



export default router;
