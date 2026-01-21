import express from "express";
import { connectDb } from "../db.js";
import { ObjectId } from "mongodb";

const router = express.Router();

// POST /M01036513/follow
// Follow a user

router.post("/", async (req, res) => {
  try {
    if (!req.session.user)
      return res.status(401).json({ message: "not logged in" });

    const { followUserId } = req.body;

    if (!followUserId)
      return res.status(400).json({ message: "followUserId required" });

    // prevent user from following themselves
    if (followUserId === req.session.user.id) {
      return res.status(400).json({ message: "you cannot follow yourself" });
    }

    const db = await connectDb();
    const followsCollection = db.collection("follows");
    const usersCollection = db.collection("users");

    const userToFollow = await usersCollection.findOne({
      _id: new ObjectId(followUserId),
    });
    if (!userToFollow)
      return res.status(404).json({ message: "user to follow not found" });

    const existingFollow = await followsCollection.findOne({
      userId: req.session.user.id,
      followUserId,
    });
    if (existingFollow)
      return res.status(400).json({ message: "already following this user" });

    await followsCollection.insertOne({
      userId: req.session.user.id,
      followUserId,
      timestamp: new Date(),
    });

    res.json({ message: `now following ${userToFollow.username}` });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "internal server error" });
  }
});

// DELETE /M01036513/follow
// Unfollow a user

router.delete("/", async (req, res) => {
  try {
    if (!req.session.user)
      return res.status(401).json({ message: "not logged in" });

    const { followUserId } = req.body;
    if (!followUserId)
      return res.status(400).json({ message: "user id required" });

    const db = await connectDb();
    const followsCollection = db.collection("follows");

    await followsCollection.deleteOne({
      userId: req.session.user.id,
      followUserId: followUserId,
    });

    res.json({ message: "unfollowed successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "internal server error" });
  }
});

export default router;
