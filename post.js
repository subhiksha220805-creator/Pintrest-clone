const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/auth");
const upload = require("../middleware/upload");
const Post = require("../models/Post");

// ================= CREATE POST =================
router.post(
  "/create",
  verifyToken,
  upload.single("image"),
  async (req, res) => {
    try {
      console.log(req.body);
      console.log(req.file);

      const { title } = req.body;

      if (!title || !req.file) {
        return res.status(400).json({
          message: "Title and image required",
        });
      }

      const newPost = new Post({
        title,
        image: req.file.filename,
        user: req.user.id,
        likes: [],
      });

      await newPost.save();

      res.status(201).json({
        message: "Post uploaded ✅",
        post: newPost,
      });
    } catch (error) {
      console.log(error);

      res.status(500).json({
        message: "Upload failed ❌",
        error: error.message,
      });
    }
  }
);

// ================= GET POSTS =================
router.get("/all", async (req, res) => {
  try {
    const posts = await Post.find()
      .populate("user", "username")
      .sort({ createdAt: -1 });

    res.json(posts);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

module.exports = router;