const db = require("../model");
const User = db.user;

const checkStatus = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user || user.status === "inactive") {
      return res.status(403).json({
        success: false,
        message: "Account disabled.",
      });
    }
    next();
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message || "Error checking user status.",
    });
  }
};

module.exports = checkStatus;
