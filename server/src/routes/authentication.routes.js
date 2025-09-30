const express = require("express");
const router = express.Router();
const authenicationController = require("../controller/authentication.controller");
const authenticationMiddleware = require("../middleware/authentication");
const authorizeRolesMiddleware = require("../middleware/authorizeRoles");
const checkStatus = require("../middleware/checkStatus");

// register route
router.post("/register", authenicationController.register);

// login route
router.post("/login", authenicationController.login);

//logout route
router.post("/logout", authenicationController.logout);

// get current user
router.get(
  "/me",
  authenticationMiddleware,
  checkStatus,
  authenicationController.getCurrentUser
);

// refresh token
router.post("/refresh", authenicationController.refreshToken);

// get all users
router.get(
  "/users",
  authenticationMiddleware,
  checkStatus,
  authorizeRolesMiddleware("superadmin", "admin"),
  authenicationController.getAllUsers
);

// update user status
router.put(
  "/users/:id",
  authenticationMiddleware,
  authorizeRolesMiddleware("superadmin", "admin"),
  checkStatus,
  authenicationController.updateUserStatus
);
module.exports = router;
