const db = require("../model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = db.user;

// Register a new user
exports.register = async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;

    if (!name || !email || !phone || !password) {
      return res.status(400).json({ message: "All fields are required." });
    }

    // Check if email or phone already exists
    const existingUser = await User.findOne({
      $or: [{ email }, { phone }],
    });

    if (existingUser) {
      return res.status(400).json({ message: "Email or phone already taken." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({
      name,
      email,
      phone,
      password: hashedPassword,
    });

    await newUser.save();
    res
      .status(201)
      .json({ success: true, message: "User registered successfully." });
  } catch (error) {
    console.error("Error during registration:", error.message);
    res.status(500).json({ message: error.message });
  }
};

// Login
exports.login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found." });

    if (user.status === "inactive") {
      return res
        .status(403)
        .json({ message: "Your account is disabled. Contact Super Admin." });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: "Incorrect password." });

    const accessToken = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "3h" }
    );

    const refreshToken = jwt.sign(
      { id: user._id },
      process.env.JWT_REFRESH_SECRET,
      { expiresIn: "7d" }
    );

    res.cookie("accessToken", accessToken, {
      httpOnly: true,
      maxAge: 3 * 60 * 60 * 1000,
    });
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.status(200).json({
      success: true,
      message: "User login successful.",
      user: {
        token: accessToken,
        name: user.name,
        role: user.role,
        email: user.email,
        phone: user.phone,
      },
    });
  } catch (error) {
    console.error("Error during login:", error.message);
    res.status(500).json({ message: error.message });
  }
};

// Logout
exports.logout = (req, res) => {
  try {
    res.clearCookie("accessToken", { httpOnly: true });
    res.clearCookie("refreshToken", { httpOnly: true });
    res
      .status(200)
      .json({ success: true, message: "User logged out successfully." });
  } catch (error) {
    console.error("Error during logout:", error.message);
    res.status(500).json({ message: error.message });
  }
};

// Get current user
exports.getCurrentUser = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }
    res.status(200).json(user);
  } catch (error) {
    console.error("Error getting current user:", error.message);
    res.status(500).json({ message: error.message });
  }
};

// Get all users (for super admin role )
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.status(200).json(users.map((user) => user.toJSON()));
  } catch (error) {
    console.error("Error fetching users:", error.message);
    res.status(500).json({ message: error.message });
  }
};
// Refresh access token
exports.refreshToken = (req, res) => {
  try {
    const token = req.cookies.refreshToken;
    if (!token)
      return res.status(401).json({ message: "Refresh token missing." });

    const decoded = jwt.verify(token, process.env.JWT_REFRESH_SECRET);
    const accessToken = jwt.sign({ id: decoded.id }, process.env.JWT_SECRET, {
      expiresIn: "3h",
    });

    res.cookie("accessToken", accessToken, {
      httpOnly: true,
      maxAge: 3 * 60 * 60 * 1000,
    });
    res.status(200).json({ success: true, message: "Access token refreshed." });
  } catch (error) {
    console.error("Error refreshing token:", error.message);
    res.status(500).json({ message: error.message });
  }
};

// Update user status
exports.updateUserStatus = async (req, res) => {
  const { id } = req.params;
  try {
    const userToUpdate = await User.findById(id);
    if (!userToUpdate) {
      return res.status(404).json({ message: "User not found." });
    }

    const requesterRole = req.user.role;
    const targetRole = userToUpdate.role;
    const { status } = req.query;

    if (targetRole === "superadmin") {
      return res
        .status(403)
        .json({ message: "Cannot change status of a superadmin." });
    }

    if (targetRole === "admin" && requesterRole !== "superadmin") {
      return res
        .status(403)
        .json({ message: "Only superadmin can change status of an admin." });
    }

    if (
      targetRole === "cashier" &&
      !["superadmin", "admin"].includes(requesterRole)
    ) {
      return res.status(403).json({
        message: "Only superadmin or admin can change status of a cashier.",
      });
    }

    userToUpdate.status = status ?? "inactive";
    await userToUpdate.save();

    res.status(200).json({
      success: true,
      message: `User status updated to ${userToUpdate.status}.`,
    });
  } catch (error) {
    console.error("Error updating user status:", error.message);
    res.status(500).json({ message: error.message });
  }
};
