const mongoose = require("mongoose");

const unitSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    abbreviation: {
      type: String,
      trim: true,
      uppercase: true,
    },
  },
  {
    timestamps: true,
  }
);

unitSchema.methods.toJSON = function () {
  const { __v, _id, ...Object } = this.toObject();
  Object.id = _id;
  return Object;
};

module.exports = mongoose.model("Unit", unitSchema);
