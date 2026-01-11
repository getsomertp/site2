const mongoose = require("mongoose");
const schema = new mongoose.Schema({
  name: String,
  referralLink: String,
  leaderboardApi: String,
  isActive: { type: Boolean, default: true }
});
module.exports = mongoose.model("Casino", schema);