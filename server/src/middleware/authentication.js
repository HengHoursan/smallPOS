const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) => {
  const token = req.cookies.accessToken;
  if (!token) {
    return res
      .status(401)
      .json({ success: false, message: "No token provided." });
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (decoded) {
      req.user = decoded;
      next();
    } else {
      return res
        .status(403)
        .json({ success: false, message: "Invalid token." });
    }
  } catch (err) {
    return res
      .status(403)
      .json({ success: false, message: err.message || "Invalid token." });
  }
};

module.exports = verifyToken;
