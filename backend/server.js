const express = require("express");
const app = express();
const mongoose = require("mongoose");

const { User } = require("./models/userModel");
const { Admin } = require("./models/adminModel");
const bcrypt = require("bcrypt");
const session = require("express-session");
const crypto = require("crypto");
const secretKey = crypto.randomBytes(64).toString("hex");
const cors = require("cors");

const mongoDBURL =
  "mongodb+srv://marshelimnevan:b!Nu$29032002@locallegend.ep0fj.mongodb.net/Locallegend?retryWrites=true&w=majority&appName=Locallegend";

//middleware for parsing request body
app.use(express.json());

//middleware for cors policy
app.use(
  cors({
    origin: "*", // Replace with your frontend's origin
    credentials: true, // Allow cookies
  })
);

//middleware for login session
app.use(
  session({
    secret: secretKey,
    resave: false,
    saveUninitialized: true,
    cookie: {
      secure: false, // Set to true in production with HTTPS
      httpOnly: true,
      sameSite: "lax", // Adjust if cross-origin requests persist
    },
  })
);

// app.get("/", (req, res) => {
//   console.log(req);
//   return res.status(234).send("Welcome to MERN Stack");
//   // res.json({ users: ["userOne", "userTwo", "userThree"] });
// });

//route to admin login
app.post("/login", async (req, res) => {
  const { username, password } = req.body;

  try {
    const admin = await Admin.findOne({ username });
    if (!admin) return res.status(401).json({ message: "Invalid username" });

    const isPassword = await bcrypt.compare(password, admin.password);
    if (!isPassword)
      return res.status(401), express.json({ message: "Invalid passwords" });

    console.log("Login request received:", req.body);
    req.session.adminId = admin._id;
    res.status(200).json({ message: "Login Successful!" });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Internal server Error", error: err.message });
  }
});

app.get("/ping", (req, res) => {
  res.send("Backend is reachable!");
});

//add admin
app.post("/adminRegister", async (req, res) => {
  try {
    if (!req.body.username) {
      return res.status(400).send({
        message: "Fill the username",
      });
    }
    if (!req.body.password) {
      return res.status(400).send({
        message: "Fill the password",
      });
    }

    const newAdmin = {
      username: req.body.username,
      password: req.body.password,
    };

    const admin = await Admin.create(newAdmin);

    return res.status(201).send(admin);
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
});

//route to post new registrator
app.post("/register", async (req, res) => {
  try {
    if (!req.body.fullName) {
      return res.status(400).send({
        message: "Send all required fields: fullName",
      });
    }
    const newUser = {
      fullName: req.body.fullName,
      gender: req.body.gender,
      idNumber: req.body.idNumber,
      dob: new Date(req.body.dob),
      age: req.body.age,
      email: req.body.email,
      phoneNumber: req.body.phoneNumber,
      address: req.body.address,
      route: req.body.route,
      voucherCode: req.body.voucherCode,
      community: req.body.community,
      vest: req.body.vest,
      jersey: req.body.jersey,
      bloodType: req.body.bloodType,
      emergencyName: req.body.emergencyName,
      emergencyNumber: req.body.emergencyNumber,
    };
    const user = await User.create(newUser);

    return res.status(200).send(user);
  } catch (err) {
    console.log(err.message);
    res.status(500).send({ message: err.message });
  }
});

//route to get all the registrator
app.get("/users", async (req, res) => {
  try {
    const users = await User.find({});

    return res.status(200).json({
      count: users.length,
      data: users,
    });
  } catch (err) {
    console.log(err.message);
    res.status(500).send({ message: err.message });
  }
});

mongoose
  .connect(mongoDBURL)
  .then(() => {
    console.log("Connected to database");
    app.listen(5000, "0.0.0.0", () => {
      console.log("Server started on port 5000 and running on all interfaces");
    });
  })
  .catch((err) => {
    console.log(err);
  });
