import express from "express";
import { connectDb } from "../db.js";

const router = express.Router();

// POST /M01036513/contents
// Create a new post

router.post("/", async (req, res) => {
  try {
    if (!req.session.user)
      return res.status(401).json({ message: "not logged in" });

    const { content } = req.body;
    if (!content || content.trim() === "")
      return res.status(400).json({ message: "post content required" });

    const db = await connectDb();
    const postsCollection = db.collection("posts");

    const result = await postsCollection.insertOne({
      userId: req.session.user.id,
      username: req.session.user.username,
      content: content.trim(),
      timestamp: new Date(),
    });

    res.status(201).json({ message: "post created", id: result.insertedId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "internal server error" });
  }
});

// GET /M01036513/contents?q=text
// Search posts by content text

router.get("/", async (req, res) => {
  try {
    const db = await connectDb();
    const postsCollection = db.collection("posts");

    const query = req.query.q || "";
    const posts = await postsCollection
      .find({ content: { $regex: query, $options: "i" } })
      .sort({ timestamp: -1 })
      .toArray();

    res.json(posts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "internal server error" });
  }
});

export default router;
