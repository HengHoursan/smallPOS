const express = require("express");
const router = express.Router();
const unitController = require("../controller/unit.controller");
const authenticationMiddleware = require("../middleware/authentication");
const authorizeRolesMiddleware = require("../middleware/authorizeRoles");
const checkStatus = require("../middleware/checkStatus");

router.get("/", unitController.getAllUnits);
router.get("/:id", unitController.getUnitById);

router.post(
  "/",
  authenticationMiddleware,
  checkStatus,
  authorizeRolesMiddleware("superadmin", "admin"),
  unitController.createUnit
);

router.put(
  "/:id",
  authenticationMiddleware,
  checkStatus,
  authorizeRolesMiddleware("superadmin", "admin"),
  unitController.updateUnit
);

router.delete(
  "/:id",
  authenticationMiddleware,
  checkStatus,
  authorizeRolesMiddleware("superadmin", "admin"),
  unitController.deleteUnit
);

module.exports = router;
