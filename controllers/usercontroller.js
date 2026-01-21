import { createUser,loginUser } from "../services/userServices.js";
import { sendSignupOtpService, verifySignupOtpService } from "../services/otpServices.js";


// get signup page
export const signupPage = (req, res) => {
  res.render("user/signup", { error: null });
};

// send otp
export const sendSignupOtp = async (req, res) => {
  try {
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

    await loginUser(identifier, password);

    res.redirect("/");

  } catch (error) {
    res.render("user/login", { error: error.message });
  }
};
