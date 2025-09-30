const express = require("express");
const path = require("path");
const mongoConnection = require("./src/config/mongoConnection");
const cors = require("cors");
const authenticationRoutes = require("./src/routes/authentication.routes");
const productCategoryRoutes = require("./src/routes/productCategory.routes");
const productRoutes = require("./src/routes/product.routes");
const saleRoutes = require("./src/routes/sale.route");
const customerRoutes = require("./src/routes/customer.routes");
const inventoryRoutes = require("./src/routes/inventory.routes");
const unitRoutes = require("./src/routes/unit.routes");
const cookieParser = require("cookie-parser");

const app = express();
const PORT = process.env.PORT || 3001;
// Connect to MongoDB
mongoConnection();

// Middleware
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: ["http://localhost:5173"],
    credentials: true,
  })
);

// define routes
app.use("/api/auth", authenticationRoutes);
app.use("/api/products", productRoutes);
app.use("/api/productCategories", productCategoryRoutes);
app.use("/api/sales", saleRoutes);
app.use("/api/customers", customerRoutes);
app.use("/api/inventories", inventoryRoutes);
app.use("/api/units", unitRoutes);

// Port listening
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
