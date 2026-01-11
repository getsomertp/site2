const express = require("express");
const router = express.Router();
const Casino = require("../models/Casino");
const auth = require("../utils/auth");

router.get("/", async (req, res) => {
  const casinos = await Casino.find({ isActive: true });
  res.json(casinos);
});

router.post("/", auth, async (req, res) => {
  if (!req.user.admin) return res.status(403).send("Admins only");
  const casino = await Casino.create(req.body);
  res.json(casino);
});
module.exports = router;