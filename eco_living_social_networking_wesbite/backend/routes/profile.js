import express from "express";
import { connectDb } from "../db.js";
import { ObjectId } from "mongodb";

const router = express.Router();

// GET /M01036513/profile/stats
// return post count, following count, followers count

router.get("/stats", async (req, res) => {
  try {
    if (!req.session.user)
      return res.status(401).json({ message: "not logged in" });

    const db = await connectDb();

    const posts = await db
      .collection("posts")
      .countDocuments({ userId: req.session.user.id });

    const following = await db
      .collection("follows")
      .countDocuments({ userId: req.session.user.id });

    const followers = await db
      .collection("follows")
      .countDocuments({ followUserId: req.session.user.id });

    res.json({ posts, following, followers });
  } catch (err) {
    res.status(500).json({ message: "internal server error" });
  }
});

// GET /M01036513/profile/following

router.get("/following", async (req, res) => {
  try {
    if (!req.session.user)
      return res.status(401).json({ message: "not logged in" });

    const db = await connectDb();

    const follows = await db
      .collection("follows")
      .find({ userId: req.session.user.id })
      .toArray();

    const ids = follows.map((f) => new ObjectId(f.followUserId));

    const users = await db
      .collection("users")
      .find({ _id: { $in: ids } })
      .toArray();

    res.json(users);
  } catch (err) {
    res.status(500).json({ message: "internal server error" });
  }
});

// GET /M01036513/profile/followers

router.get("/followers", async (req, res) => {
  try {
    if (!req.session.user)
      return res.status(401).json({ message: "not logged in" });

    const db = await connectDb();

    const follows = await db
      .collection("follows")
      .find({ followUserId: req.session.user.id })
      .toArray();

    const ids = follows.map((f) => new ObjectId(f.userId));

    const users = await db
      .collection("users")
      .find({ _id: { $in: ids } })
      .toArray();

    res.json(users);
  } catch (err) {
    res.status(500).json({ message: "internal server error" });
  }
});

export default router;
