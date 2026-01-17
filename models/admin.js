import mongoose from "mongoose";

const adminSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true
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

    password: {
      type: String,
      required: true
    }
  },
  {
    timestamps: true   // auto creates createdAt & updatedAt
  }
);

module.exports = mongoose.model("Admin", adminSchema);
