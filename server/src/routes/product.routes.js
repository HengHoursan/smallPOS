const express = require("express");
const router = express.Router();
const productController = require("../controller/product.controller");
const authenticationMiddleware = require("../middleware/authentication");
const authorizeRolesMiddleware = require("../middleware/authorizeRoles");
const upload = require("../middleware/multerCloudinary");
const checkStatus = require("../middleware/checkStatus");

router.get("/", productController.getAllProducts);
router.get("/:id", productController.getProductById);

router.post(
  "/",
  authenticationMiddleware,
  checkStatus,
  authorizeRolesMiddleware("superadmin", "admin"),
  upload.single("image"),
  productController.createProduct
);

router.put(
  "/:id",
  authenticationMiddleware,
  checkStatus,
  authorizeRolesMiddleware("superadmin", "admin"),
  upload.single("image"),
  productController.updateProduct
);

router.delete(
  "/:id",
  authenticationMiddleware,
  checkStatus,
  authorizeRolesMiddleware("superadmin", "admin"),
  productController.deleteProduct
);

module.exports = router;
