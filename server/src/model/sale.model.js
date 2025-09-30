const mongoose = require("mongoose");

const saleSchema = new mongoose.Schema(
  {
    items: [
      {
        productId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product",
          required: true,
        },
        name: { type: String, required: true },
        price: { type: Number, required: true },
        quantity: { type: Number, required: true, min: 1 },
        subtotal: { type: Number, required: true }, // price * quantity
      },
    ],
    total: { type: Number, required: true, min: 0 },
    cashierId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    customerId: {
      // optional
      type: mongoose.Schema.Types.ObjectId,
      ref: "Customer",
      default: null,
    },
    status: {
      type: String,
      enum: ["PENDING", "PAID", "CANCELLED"],
      default: "PENDING",
    },
    payment: {
      amount: { type: Number, required: true },
      currency: { type: String, enum: ["KHR", "USD"], default: "KHR" },
      method: { type: String, enum: ["cash", "card", "khqr"], default: "cash" },
      qr: { type: String },
      md5: { type: String },
      expiration: { type: Number },
      bakongHash: { type: String },
      fromAccountId: { type: String },
      toAccountId: { type: String },
      transactionId: { type: String },
      externalRef: { type: String },
      paid: { type: Boolean, default: false },
      paidAt: { type: Date },
    },
    saleDate: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

// Customize JSON response
saleSchema.methods.toJSON = function () {
  const { __v, _id, ...object } = this.toObject();
  object.id = _id;
  return object;
};

module.exports = mongoose.model("Sale", saleSchema);
