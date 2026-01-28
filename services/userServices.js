import User from "../models/user.js";
import bcrypt from "bcrypt";

// create user
export const createUser = async (userData) => {
  const {
    firstName,
    lastName,
    email,
    phone,
    password,
    referralCode
  } = userData;

  // check existing user
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new Error("Email already exists");
  }

  // generate username
  const randomNum = Math.floor(1000 + Math.random() * 9000);
  const userName = `${firstName.toLowerCase()}${randomNum}`;

  // hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  const user = new User({
  firstName,
  lastName,
  userName,
  email,
  phone,
  password: hashedPassword,
  authProviders: {
    google: false,
    local: true // 🔴 REQUIRED
  }
});


  // optional referral code
  if (referralCode) {
    user.referralCode = referralCode;
  }

  return await user.save();
};



// login user
export const loginUser = async (identifier, password) => {
  const user = await User.findOne({
    $or: [
      { email: identifier },
      { userName: identifier }
    ]
  });

  if (!user) {
    throw new Error("User not found");
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    throw new Error("Invalid password");
  }
  return user;
};
