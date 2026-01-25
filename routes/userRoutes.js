import express from "express";
import passport from "passport";

import {
    signupPage,
    sendSignupOtp,
    verifySignupOtp,
    loginPage,
    loginSubmit,
    homePage,
    userProfile
} from "../controllers/usercontroller.js";
import { isLoggedIn } from "../middlewares/authMiddleware.js";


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
router.get(
    "/auth/google/callback",
    passport.authenticate("google", { failureRedirect: "/login" }),
    (req, res) => {
        req.session.userId = req.user._id;
        res.redirect("/");
    }
);

//home page
router.get("/", homePage);

// account
router.get("/account", isLoggedIn, userProfile);


export default router;
