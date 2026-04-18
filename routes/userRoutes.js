const express = require("express");
const router = express.Router();
const User = require("../models/User");
const basicAuth = require("../middleware/auth");

// CREATE
router.post("/", basicAuth, async (req, res) => {
  try {
    const user = new User(req.body);
    const savedUser = await user.save();
    res.status(201).json(savedUser);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// READ ALL
router.get("/", basicAuth, async (req, res) => {
  const users = await User.find();
  res.json(users);
});

// READ SINGLE
router.get("/:id", basicAuth, async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    res.json(user);
  } catch {
    res.status(404).json({ message: "User not found" });
  }
});

// UPDATE
router.put("/:id", basicAuth, async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updatedUser);
  } catch {
    res.status(400).json({ message: "Update failed" });
  }
});

// DELETE
router.delete("/:id", basicAuth, async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "User deleted" });
  } catch {
    res.status(400).json({ message: "Delete failed" });
  }
});

module.exports = router;