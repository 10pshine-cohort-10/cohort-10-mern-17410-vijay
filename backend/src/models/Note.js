const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200,
    },
    content: {
      type: String,
      default: "",
      maxlength: 50000,
    },
  },
  { timestamps: true },
);

noteSchema.index({ userId: 1, updatedAt: -1 });

module.exports = mongoose.model("Note", noteSchema);
