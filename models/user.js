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
      required: true,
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
      required: true
    },

    profileImage: {
      type: String,
      default: ""
    },

    referralCode: {
      type: String,
      unique: true
    },

    oauthProvider: {
      type: String,   
      default: null
    },

    oauthId: {
      type: String,
      default: null
    },

    password: {
      type: String
    },

    status: {
      type: String,
      enum: ["active", "pending", "suspended"],
      default: "pending"
    }
  },
  {
    timestamps: true   
  }
);

const User = mongoose.model("User", userSchema);
export default User;
