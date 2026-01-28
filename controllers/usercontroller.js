import {
  createUser,
  loginUser
} from "../services/userServices.js";
import { sendSignupOtpService, verifySignupOtpService } from "../services/otpServices.js";
import User from "../models/user.js";



// get signup page
export const signupPage = (req, res) => {
  res.render("user/signup", { error: null });
};

// send otp
export const sendSignupOtp = async (req, res) => {
  try {
    const { email } = req.body;

    const existingUser = await User.findOne({ email });

    if (existingUser) {

      const isGoogleOnlyUser =
        existingUser.authProviders?.google === true &&
        existingUser.authProviders?.local !== true;

      if (isGoogleOnlyUser) {
        return res.json({
          success: false,
          message: "This email is already registered using Google. Please sign in with Google or set a password."
        });
      }

      return res.json({
        success: false,
        message: "Email already registered. Please login."
      });
    }

    await sendSignupOtpService(req.body);
    res.json({ success: true, message: "OTP sent to email" });
  } catch (error) {
    console.error("OTP ERROR:", error);
    res.json({ success: false, message: error.message });
  }
};

// verify otp
export const verifySignupOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const userData = await verifySignupOtpService(email, otp);

    await createUser(userData);



    res.json({ success: true });

  } catch (error) {
    console.error("SIGNUP ERROR:", error);
    res.json({ success: false, message: error.message });
  }
};

// show login page
export const loginPage = (req, res) => {
  res.render("user/login", { error: null });
};

// handle login
export const loginSubmit = async (req, res) => {
  try {
    const { identifier, password } = req.body;

    const user = await loginUser(identifier, password);
    req.session.userId = user._id;
    res.redirect("/");


  } catch (error) {
    res.render("user/login", { error: error.message });
  }
};

//home page
export const homePage = (req, res) => {
  res.render("user/home", { title: "Bella Beauty" });
};
// profile page
export const userProfile = async (req, res) => {
  const user = await User.findById(req.session.userId).lean();
  res.render("user/userProfile", { user });
};

