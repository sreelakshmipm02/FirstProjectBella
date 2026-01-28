import Otp from "../models/otp.js";
import { generateOtp, sendOtpEmail } from "../utils/otpService.js";
import { tempUserStore } from "../utils/tempUserStore.js";

//otp send service
export const sendSignupOtpService = async (userData) => {
  const { firstName, lastName, email, phone, password } = userData;

  if (!email) {
    throw new Error("Email is required");
  }

  // generate OTP
  const otp = generateOtp();

  // remove old OTP
  await Otp.deleteMany({ email });

  // save new OTP
  await Otp.create({ email, otp });

  // store temp user
  if (!tempUserStore.has(email)) {
    tempUserStore.set(email, {
      firstName,
      lastName,
      email,
      phone,
      password
    });
  }

  // send email
  await sendOtpEmail(email, otp);

  return true;
};

//otp verify service
export const verifySignupOtpService = async (email, otp) => {
  const record = await Otp.findOne({ email, otp });

  if (!record) {
    throw new Error("Invalid or expired OTP");
  }

  const userData = tempUserStore.get(email);

  if (!userData) {
    throw new Error("Session expired! Signup again.");
  }
  // cleanup
  await Otp.deleteMany({ email });
  tempUserStore.delete(email);

  return userData;
};
