const express = require("express");
const router = express.Router();
const auth = require("../utils/auth");
const User = require("../models/User");

router.post("/submit", auth, async (req, res) => {
  const { address, proofImage } = req.body;
  const user = await User.findById(req.user.id);
  user.wallet = { address, proofImage, verified: false };
  await user.save();
  res.json({ success: true });
});

router.get("/admin", auth, async (req, res) => {
  if (!req.user.admin) return res.status(403).send("Admins only");
  const users = await User.find({ "wallet.address": { $exists: true } });
  res.json(users);
});
module.exports = router;