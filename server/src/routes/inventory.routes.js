const express = require("express");
const router = express.Router();
const inventoryController = require("../controller/inventory.controller");
const authenticationMiddleware = require("../middleware/authentication");
const authorizeRolesMiddleware = require("../middleware/authorizeRoles");
const checkStatus = require("../middleware/checkStatus");

// Get all inventory and low stock items
router.get(
  "/",
  authenticationMiddleware,
  checkStatus,
  authorizeRolesMiddleware("superadmin", "admin"),
  inventoryController.getAllInventory
);

router.get(
  "/low-stock",
  authenticationMiddleware,
  checkStatus,
  authorizeRolesMiddleware("superadmin", "admin"),
  inventoryController.getLowStock
);

router.get(
  "/:productId",
  authenticationMiddleware,
  checkStatus,
  authorizeRolesMiddleware("superadmin", "admin"),
  inventoryController.getInventoryByProductId
);

// Create, update, and delete inventory
router.post(
  "/",
  authenticationMiddleware,
  checkStatus,
  authorizeRolesMiddleware("superadmin", "admin"),
  inventoryController.createInventory
);

router.put(
  "/:id",
  authenticationMiddleware,
  checkStatus,
  authorizeRolesMiddleware("superadmin", "admin"),
  inventoryController.updateInventory
);

router.delete(
  "/:id",
  authenticationMiddleware,
  checkStatus,
  authorizeRolesMiddleware("superadmin", "admin"),
  inventoryController.deleteInventory
);

module.exports = router;
