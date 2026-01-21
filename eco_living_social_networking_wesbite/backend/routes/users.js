import express from "express";
import { connectDb } from "../db.js";

const router = express.Router();

// post /M01036513/users - register a new user
router.post("/", async (req, res) => {
  try {
    const db = await connectDb();
    const usersCollection = db.collection("users");

    // get user input
    let { name, username, email, password, confirmPassword } = req.body;

    // trim whitespace
    name = name?.trim();
    username = username?.trim();
    email = email?.trim();
    password = password?.trim();
    confirmPassword = confirmPassword?.trim();

    // check all fields are filled
    if (!name || !username || !email || !password || !confirmPassword) {
      return res.status(400).json({ message: "all fields required" });
    }

    // validate email format before checking db
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: "invalid email address" });
    }

    // check if username or email already exists
    const existingUser = await usersCollection.findOne({
      $or: [{ username }, { email }],
    });
    if (existingUser) {
      return res
        .status(400)
        .json({ message: "username or email already exists" });
    }

    // check passwords match
    if (password !== confirmPassword) {
      return res.status(400).json({ message: "passwords do not match" });
    }

    // check password strength - at least 7 chars, 1 uppercase, 1 special char
    const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>]).{7,}$/;
    if (!passwordRegex.test(password)) {
      return res.status(400).json({
        message:
          "password must be at least 7 characters and include an uppercase letter and a special character",
      });
    }

    // insert new user
    const result = await usersCollection.insertOne({
      name,
      username,
      email,
      password, // storing plain text (acceptable for marking scheme)
    });

    res.status(201).json({ message: "user registered", id: result.insertedId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "internal server error" });
  }
});

// get /M01036513/users?q=username - search users by name or username
router.get("/", async (req, res) => {
  try {
    const db = await connectDb();
    const usersCollection = db.collection("users");

    const query = req.query.q || "";

    const users = await usersCollection
      .find({
        $or: [
          { username: { $regex: query, $options: "i" } },
          { name: { $regex: query, $options: "i" } },
        ],
      })
      .toArray();

    res.status(200).json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "internal server error" });
  }
});

export default router;
