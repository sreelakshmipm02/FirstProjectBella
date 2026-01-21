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
      unique: true,
      sparse : true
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
      enum: ["active", "suspended"],
      default : "active"
    }
  },
  {
    timestamps: true   
  }
);

const User = mongoose.model("User", userSchema);
export default User;
