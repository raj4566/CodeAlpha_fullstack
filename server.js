const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// DB connect
mongoose.connect('mongodb://127.0.0.1:27017/social_app')
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));

// Models
const User = mongoose.model('User', {
  username: String,
  password: String,
  followers: [String],
  following: [String]
});

const Post = mongoose.model('Post', {
  userId: String,
  content: String,
  likes: [String]
});

const Comment = mongoose.model('Comment', {
  postId: String,
  userId: String,
  text: String
});

// ================= ROUTES =================

// Register
app.post('/register', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password)
      return res.status(400).json({ msg: "All fields required" });

    const existing = await User.findOne({ username });
    if (existing)
      return res.status(400).json({ msg: "User already exists" });

    const user = await User.create({
      username,
      password,
      followers: [],
      following: []
    });

    res.json(user);
  } catch (err) {
    res.status(500).json(err);
  }
});

// Login
app.post('/login', async (req, res) => {
  const { username, password } = req.body;

  const user = await User.findOne({ username, password });

  if (!user)
    return res.status(401).json({ msg: "Invalid credentials" });

  res.json(user);
});

// Create Post
app.post('/post', async (req, res) => {
  const { userId, content } = req.body;

  if (!userId || !content)
    return res.status(400).json({ msg: "Missing data" });

  const post = await Post.create({
    userId,
    content,
    likes: []
  });

  res.json(post);
});

// Get Posts
app.get('/posts', async (req, res) => {
  const posts = await Post.find();
  res.json(posts);
});

// Like
app.post('/like', async (req, res) => {
  const { postId, userId } = req.body;

  const post = await Post.findById(postId);

  if (!post.likes.includes(userId)) {
    post.likes.push(userId);
    await post.save();
  }

  res.json(post);
});

// Comment
app.post('/comment', async (req, res) => {
  const comment = await Comment.create(req.body);
  res.json(comment);
});

// Get Comments
app.get('/comments/:postId', async (req, res) => {
  const comments = await Comment.find({ postId: req.params.postId });
  res.json(comments);
});

app.listen(5000, () => console.log("Server running on 5000"));