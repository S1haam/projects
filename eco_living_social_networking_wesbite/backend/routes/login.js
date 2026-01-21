import express from "express";
import { connectDb } from "../db.js";

const router = express.Router();

// GET /M01036513/login
// Check if user is logged in

router.get("/", (req, res) => {
  if (req.session.user) {
    res.json({ loggedIn: true, username: req.session.user.username });
  } else {
    res.json({ loggedIn: false });
  }
});

// POST /M01036513/login
// Log in a user

router.post("/", async (req, res) => {
  try {
    const db = await connectDb();
    const usersCollection = db.collection("users");

    const { username, password } = req.body;

    // check input
    if (!username || !password) {
      return res
        .status(400)
        .json({ message: "username and password required" });
    }

    // find user by username & password
    const user = await usersCollection.findOne({ username, password });

    if (!user) {
      return res.status(401).json({ message: "invalid username or password" });
    }

    // save session info (convert ObjectId to string)
    req.session.user = {
      username: user.username,
      id: user._id.toString(),
    };

    res.json({ message: "login successful", username: user.username });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "internal server error" });
  }
});

// DELETE /M01036513/login
// Log out the current user

router.delete("/", (req, res) => {
  req.session.destroy((err) => {
    if (err) return res.status(500).json({ message: "could not log out" });
    res.json({ message: "logout successful" });
  });
});

export default router;
