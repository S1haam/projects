import express from "express";
import { connectDb } from "../db.js";

const router = express.Router();


// GET /M01036513/feed
// Get posts from users the logged-in user follows

router.get("/", async (req, res) => {
  try {
    if (!req.session.user)
      return res.status(401).json({ message: "not logged in" });

    const db = await connectDb();
    const followsCollection = db.collection("follows");
    const postsCollection = db.collection("posts");

    // get list of followed users
    const following = await followsCollection
      .find({ userId: req.session.user.id })
      .toArray();
    const followedUserIds = following.map((f) => f.followUserId);

    if (!followedUserIds.length) return res.json([]);

    const posts = await postsCollection
      .find({ userId: { $in: followedUserIds } })
      .sort({ timestamp: -1 })
      .toArray();

    res.json(posts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "internal server error" });
  }
});

export default router;
