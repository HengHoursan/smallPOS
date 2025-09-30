const express = require("express");
const router = express.Router();
const categoryController = require("../controller/productCategory.controller");
const authenticationMiddleware = require("../middleware/authentication");
const authorizeRolesMiddleware = require("../middleware/authorizeRoles");
const checkStatus = require("../middleware/checkStatus");

// Public: get all or one product category
router.get("/", categoryController.getAllCategories);
router.get("/:id", categoryController.getCategoryById);

// Protected: create/update (Admin, Editor)
router.post(
  "/",
  authenticationMiddleware,
  checkStatus,
  authorizeRolesMiddleware("superadmin", "admin"),
  categoryController.createCategory
);

router.put(
  "/:id",
  authenticationMiddleware,
  checkStatus,
  authorizeRolesMiddleware("superadmin", "admin"),
  categoryController.updateCategory
);

// Protected: delete (Admin only)
router.delete(
  "/:id",
  authenticationMiddleware,
  checkStatus,
  authorizeRolesMiddleware("superadmin", "admin"),
  categoryController.deleteCategory
);

module.exports = router;
