import User from "../models/user.js";
import bcrypt from "bcrypt";

export const createUser = async (userData) => {
  const { firstName, lastName, email, phone, password } = userData;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new Error("Email already exists");
  }

  // Generate username
  const randomNum = Math.floor(1000 + Math.random() * 9000);
  const userName = `${firstName.toLowerCase()}${randomNum}`;

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = new User({
    firstName,
    lastName,
    userName,
    email,
    phone,
    password: hashedPassword
  });

  return await user.save();
};
