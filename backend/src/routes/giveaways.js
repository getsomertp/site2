const express = require("express");
const router = express.Router();
const Giveaway = require("../models/Giveaway");
const auth = require("../utils/auth");

router.get("/", async (req, res) => {
  const list = await Giveaway.find().sort({ createdAt: -1 });
  res.json(list);
});

router.post("/", auth, async (req, res) => {
  if (!req.user.admin) return res.status(403).send("Admins only");
  const giveaway = await Giveaway.create({ title: req.body.title });
  res.json(giveaway);
});
module.exports = router;