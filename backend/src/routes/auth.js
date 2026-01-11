const express = require("express");
const jwt = require("jsonwebtoken");
const router = express.Router();
const User = require("../models/User");
router.post("/discord", async (req, res) => {
  const { discordId, discordUsername } = req.body;
  let user = await User.findOne({ discordId });
  if (!user) user = await User.create({ discordId, discordUsername });
  const token = jwt.sign({ id: user._id, admin: user.isAdmin }, process.env.JWT_SECRET, { expiresIn: "1d" });
  res.json({ token, user });
});
module.exports = router;