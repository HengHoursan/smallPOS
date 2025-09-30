const express = require("express");
const router = express.Router();
const saleController = require("../controller/sale.controller");
const authenticationMiddleware = require("../middleware/authentication");
const authorizeRolesMiddleware = require("../middleware/authorizeRoles");
const checkStatus = require("../middleware/checkStatus");

// Create a new sale
router.post(
  "/",
  authenticationMiddleware,
  checkStatus,
  authorizeRolesMiddleware("superadmin", "admin", "cashier"),
  saleController.createSale
);

// Check payment (simulate or real later)
router.post(
  "/check-payment",
  authenticationMiddleware,
  checkStatus,
  authorizeRolesMiddleware("superadmin", "admin", "cashier"),
  saleController.checkSalePayment
);

// Get all sales
router.get(
  "/",
  authenticationMiddleware,
  checkStatus,
  authorizeRolesMiddleware("superadmin", "admin"),
  saleController.getAllSales
);

// Get sale by ID
router.get(
  "/:id",
  authenticationMiddleware,
  checkStatus,
  authorizeRolesMiddleware("superadmin", "admin"),
  saleController.getSaleById
);

module.exports = router;
