const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// CONNECT MONGODB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// CREATE USER MODEL
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  photo: String
});

const User = mongoose.model("User", userSchema);

// REGISTER API
app.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  const newUser = new User({ name, email, password });
  await newUser.save();

  res.json({ message: "User registered successfully" });
});

// LOGIN API
app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email, password });

  if (user) {
    res.json(user);
  } else {
    res.json({ message: "Invalid credentials" });
  }
});

// START SERVER
app.listen(process.env.PORT, () => {
  console.log("Server running on port " + process.env.PORT);
});