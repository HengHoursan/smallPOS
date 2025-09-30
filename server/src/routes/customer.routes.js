const express = require("express");
const router = express.Router();
const customerController = require("../controller/customer.controller");
const authenticationMiddleware = require("../middleware/authentication");
const authorizeRolesMiddleware = require("../middleware/authorizeRoles");
const checkStatus = require("../middleware/checkStatus");

router.get(
  "/",
  authenticationMiddleware,
  checkStatus,
  customerController.getAllCustomers
);
router.get(
  "/:id",
  authenticationMiddleware,
  checkStatus,
  customerController.getCustomerById
);

router.post(
  "/",
  authenticationMiddleware,
  checkStatus,
  authorizeRolesMiddleware("superadmin", "admin", "cashier"),
  customerController.createCustomer
);

router.put(
  "/:id",
  authenticationMiddleware,
  checkStatus,
  authorizeRolesMiddleware("superadmin", "admin", "cashier"),
  customerController.updateCustomer
);

router.delete(
  "/:id",
  authenticationMiddleware,
  checkStatus,
  authorizeRolesMiddleware("superadmin", "admin"),
  customerController.deleteCustomer
);

module.exports = router;
