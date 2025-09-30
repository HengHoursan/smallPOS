const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Access denied. Your role "${
          req.user.role
        }" is not authorized for this action. Allowed roles: ${allowedRoles.join(
          ", "
        )}.`,
      });
    }
    next();
  };
};
module.exports = authorizeRoles;
