import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      trim: true
    },

    lastName: {
      type: String,
      trim: true
    },

    userName: {
      type: String,
      required: true,
      unique: true,
      lowercase: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true
    },

    phone: {
      type: String,
      default: null
    },

    profileImage: {
      type: String,
      default: ""
    },

    referralCode: {
      type: String,
      unique: true,
      sparse: true
    },

    googleId: {
      type: String,
      unique: true,
      sparse: true
    },


    password: {
      type: String
    },

    status: {
      type: String,
      enum: ["active", "suspended"],
      default: "active"
    },
    authProvider: {
      type: String,
      enum: ["local", "google"],
      default: "local"
    }

  },
  {
    timestamps: true
  }
);

const User = mongoose.model("User", userSchema);
export default User;
