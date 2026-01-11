const mongoose = require("mongoose");
const schema = new mongoose.Schema({
  title: String,
  status: { type: String, enum: ["active", "closed"], default: "active" },
  participants: [String],
  winner: String,
  endedAt: Date
});
module.exports = mongoose.model("Giveaway", schema);