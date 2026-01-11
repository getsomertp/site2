const mongoose = require("mongoose");
const userSchema = new mongoose.Schema({
  discordId: String,
  discordUsername: String,
  kickUsername: String,
  wallet: {
    address: String,
    verified: Boolean,
    proofImage: String
  },
  referrals: [String],
  privacySettings: {
    showDiscord: { type: Boolean, default: true },
    showKick: { type: Boolean, default: true },
    showLeaderboardStats: { type: Boolean, default: true },
    showGiveaways: { type: Boolean, default: true }
  },
  isAdmin: { type: Boolean, default: false }
}, { timestamps: true });
module.exports = mongoose.model("User", userSchema);