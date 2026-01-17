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
      required: true,
      unique: true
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

module.exports = mongoose.model("User", userSchema);
