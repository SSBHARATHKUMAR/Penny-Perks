const mongoose = require("mongoose");

const clientSchema = new mongoose.Schema(
  {
    clientId: { type: String, unique: true, sparse: true },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    company: { type: String, trim: true },
    phone: { type: String, trim: true },
    // No password until the client accepts an invitation / resets via one-time token.
    password: { type: String, select: false },
    status: {
      type: String,
      enum: ["Invited", "Active", "Disabled"],
      default: "Invited",
    },
    inviteTokenHash: { type: String, select: false },
    inviteExpires: { type: Date, select: false },
    resetTokenHash: { type: String, select: false },
    resetExpires: { type: Date, select: false },
    pricingRequest: { type: mongoose.Schema.Types.ObjectId, ref: "PricingRequest" },
    lastLoginAt: { type: Date },
  },
  { timestamps: true }
);

clientSchema.methods.toJSON = function () {
  const obj = this.toObject();
  delete obj.password;
  delete obj.inviteTokenHash;
  delete obj.inviteExpires;
  delete obj.resetTokenHash;
  delete obj.resetExpires;
  return obj;
};

module.exports = mongoose.models.Client || mongoose.model("Client", clientSchema);
