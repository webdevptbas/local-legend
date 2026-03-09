const mongoose = require("mongoose");

const userSchema = mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
    },
    gender: {
      type: String,
      required: true,
    },
    idNumber: {
      type: String,
      required: true,
    },
    dob: {
      type: Date,
      required: true,
    },
    age: {
      type: Number,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    phoneNumber: {
      type: String,
      required: true,
    },
    address: {
      type: String,
      required: true,
    },
    route: {
      type: String,
      enum: ["Long route", "Short route"],
      required: true,
    },
    voucherCode: {
      type: String,
      required: false,
    },
    community: {
      type: String,
      required: true,
    },
    vest: {
      type: String,
      required: true,
    },
    jersey: {
      type: String,
      required: true,
    },
    bloodType: {
      type: String,
      required: true,
    },
    emergencyName: {
      type: String,
      required: true,
    },
    emergencyNumber: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports.User = mongoose.model("User", userSchema);
