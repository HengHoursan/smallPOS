const db = require("../model");
const Sale = db.sale;
const Product = db.product;
const Customer = db.customer; // optional if you want

const { BakongKHQR, khqrData, IndividualInfo } = require("bakong-khqr");
const BAKONG_BASE_URL = process.env.BAKONG_PROD_BASE_API_URL;
const BAKONG_ACCESS_TOKEN = process.env.BAKONG_ACCESS_TOKEN;

// Create sale
exports.createSale = async (req, res) => {
  const { items, customerId } = req.body;
  const cashierId = req.user.id;

  try {
    if (!items || items.length === 0) {
      return res
        .status(400)
        .json({ success: false, message: "No items provided" });
    }

    // Optional: check if customer exists
    if (customerId) {
      const customer = await Customer.findById(customerId);
      if (!customer) {
        return res
          .status(404)
          .json({ success: false, message: "Customer not found" });
      }
    }

    const populatedItems = [];
    for (const item of items) {
      const product = await Product.findById(item.product_id);
      if (!product) {
        return res.status(404).json({
          success: false,
          message: `Product not found: ${item.product_id}`,
        });
      }
      if (product.stock < item.quantity) {
        return res.status(400).json({
          success: false,
          message: `Insufficient stock for product: ${product.productName}`,
        });
      }

      populatedItems.push({
        productId: product.id,
        name: product.productName,
        price: product.price,
        quantity: item.quantity,
        subtotal: product.price * item.quantity,
      });
    }

    // Calculate total
    const total = populatedItems.reduce((sum, item) => sum + item.subtotal, 0);

    const expirationTimestamp = Date.now() + 5 * 60 * 1000;
    const optionalData = {
      currency: khqrData.currency.khr,
      amount: total,
      expirationTimestamp,
    };

    const individualInfo = new IndividualInfo(
      process.env.BAKONG_ACCOUNT_USERNAME,
      "Heng Hoursan",
      "BATTAMBANG",
      optionalData
    );

    const khqr = new BakongKHQR();
    const qrData = khqr.generateIndividual(individualInfo);
    if (!qrData.data || qrData.status?.code !== 0) {
      return res.status(400).json({
        success: false,
        message: qrData.status?.message || "Failed to generate KHQR",
        error: qrData.status || null,
      });
    }

    // Save sale
    const newSale = new Sale({
      items: populatedItems,
      total,
      cashierId,
      customerId: customerId || null,
      status: "PENDING",
      payment: {
        currency: "KHR",
        qr: qrData.data.qr,
        md5: qrData.data.md5,
        expiration: expirationTimestamp,
        amount: total,
        paid: false,
      },
    });

    await newSale.save();
    res.status(201).json({
      success: true,
      message: "Sale created successfully",
      sale: newSale,
    });
  } catch (error) {
    console.error("Error creating sale:", error);
    res
      .status(500)
      .json({ success: false, message: "Error creating sale", error });
  }
};
//check sale payment
exports.checkSalePayment = async (req, res) => {
  const { md5 } = req.body;

  try {
    if (!md5) {
      return res
        .status(400)
        .json({ success: false, message: "md5 is required" });
    }

    // Find the sale using the md5 from the QR code
    const sale = await Sale.findOne({ "payment.md5": md5 });
    if (!sale) {
      return res
        .status(404)
        .json({ success: false, message: "Sale not found" });
    }

    // If already paid, prevent reprocessing
    if (sale.status === "PAID") {
      return res.status(200).json({
        success: true,
        message: "Payment was already confirmed",
        sale,
      });
    }

    // Call Bakong API to check the transaction status
    const response = await fetch(
      `${BAKONG_BASE_URL}/check_transaction_by_md5`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${BAKONG_ACCESS_TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ md5: sale.payment.md5 }),
      }
    );

    const data = await response.json();

    // Check if the payment was successful (responseCode 0)
    if (data.responseCode === 0 && data.data?.hash) {
      // Update sale with transaction details
      sale.status = "PAID";
      sale.payment.paid = true;
      sale.payment.paidAt = new Date();
      sale.payment.bakongHash = data.data.hash;
      sale.payment.fromAccountId = data.data.fromAccountId;
      sale.payment.toAccountId = data.data.toAccountId;
      sale.payment.transactionId = data.data.transactionId;
      sale.payment.externalRef = data.data.externalRef;

      await sale.save();

      // Deduct stock for each item in the sale
      for (const item of sale.items) {
        await Product.findByIdAndUpdate(item.productId, {
          // Corrected from item.product_id
          $inc: { stock: -item.quantity },
        });
      }
      return res
        .status(200)
        .json({ success: true, message: "Payment confirmed", sale });
    } else {
      return res.status(400).json({
        success: false,
        message: data.message || "Payment not completed or found",
        data: data.data,
      });
    }
  } catch (error) {
    console.error("Error in checkSalePayment:", error.message);
    return res.status(500).json({
      success: false,
      message: "Error checking payment",
      error: error.message,
    });
  }
};
// Get all sales
exports.getAllSales = async (req, res) => {
  try {
    const sales = await Sale.find()
      .populate("cashierId", "id name")
      .populate("customerId", "id name")
      .populate("items.productId", "id name price image")
      .sort({ createdAt: -1 });

    if (!sales || sales.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No sales found",
      });
    }

    // Format response
    const formattedSales = sales.map((sale) => ({
      id: sale._id,
      items: sale.items.map((item) => ({
        productId: item.productId?._id || item.productId,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        subtotal: item.subtotal,
      })),
      total: sale.total,
      cashier: sale.cashierId
        ? { id: sale.cashierId._id, name: sale.cashierId.name }
        : null,
      customer: sale.customerId
        ? { id: sale.customerId._id, name: sale.customerId.name }
        : null,
      status: sale.status,
      payment: sale.payment,
      saleDate: sale.saleDate,
      createdAt: sale.createdAt,
      updatedAt: sale.updatedAt,
    }));

    res.status(200).json({
      success: true,
      count: sales.length,
      sales: formattedSales,
    });
  } catch (error) {
    console.error("Error fetching sales:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching sales",
      error,
    });
  }
};
// get sale by ID
exports.getSaleById = async (req, res) => {
  const { id } = req.params;
  try {
    const sale = await Sale.findById(id)
      .populate("cashierId", "id name")
      .populate("customerId", "id name")
      .populate("items.productId", "id name price image")
      .sort({ createdAt: -1 });

    if (!sale)
      return res
        .status(404)
        .json({ success: false, message: "Sale not found" });

    res.status(200).json({ success: true, sale });
  } catch (error) {
    console.error("Error retrieving sale:", error);
    res
      .status(500)
      .json({ success: false, message: "Error retrieving sale", error });
  }
};
