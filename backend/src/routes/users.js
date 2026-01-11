const express = require("express");
const router = express.Router();
const User = require("../models/User");
const auth = require("../utils/auth");

router.get("/me", auth, async (req, res) => {
  const user = await User.findById(req.user.id);
  res.json(user);
});

router.patch("/privacy", auth, async (req, res) => {
  const user = await User.findById(req.user.id);
  Object.assign(user.privacySettings, req.body);
  await user.save();
  res.json({ success: true });
});
module.exports = router;