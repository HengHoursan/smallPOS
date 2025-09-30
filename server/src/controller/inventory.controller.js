const db = require("../model");
const Inventory = db.inventory;
const Product = db.product;

// GET all inventory
exports.getAllInventory = async (req, res) => {
  try {
    const inventory = await Inventory.find().populate({
        path: "productId",
        select: "name price categoryId",
        populate: {
            path: 'categoryId',
            select: 'name'
        }
    });
    if (inventory.length === 0) {
      return res.status(404).json({ message: "No inventory found" });
    }
    res.status(200).json(inventory.map((item) => item.toJSON()));
  } catch (error) {
    console.error("Error retrieving inventory:", error);
    res.status(500).json({ message: "Error retrieving inventory", error });
  }
};

// GET inventory for a specific product
exports.getInventoryByProductId = async (req, res) => {
  const { productId } = req.params;
  try {
    const inventoryItem = await Inventory.findOne({ productId: productId }).populate("productId", "name price");
    if (!inventoryItem) {
      return res.status(404).json({ message: "Inventory for this product not found" });
    }
    res.status(200).json(inventoryItem.toJSON());
  } catch (error) {
    console.error("Error retrieving inventory item:", error);
    res.status(500).json({ message: "Error retrieving inventory item", error });
  }
};

// CREATE inventory for a product
exports.createInventory = async (req, res) => {
  const { productId, stock, minStock } = req.body;

  if (!productId || stock === undefined) {
    return res.status(400).json({ message: "Product ID and stock quantity are required" });
  }

  try {
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    const existingInventory = await Inventory.findOne({ productId });
    if (existingInventory) {
        return res.status(400).json({ message: "Inventory for this product already exists. Use update instead." });
    }

    const newInventory = new Inventory({
      productId,
      stock,
      minStock: minStock !== undefined ? minStock : 0,
    });

    await newInventory.save();
    res.status(201).json(newInventory);
  } catch (error) {
    console.error("Error creating inventory:", error);
    res.status(500).json({ message: "Error creating inventory", error });
  }
};

// UPDATE inventory for a product
exports.updateInventory = async (req, res) => {
    const { id } = req.params;
    const { stock, minStock, status } = req.body;

    try {
        const inventoryItem = await Inventory.findById(id);
        if (!inventoryItem) {
            return res.status(404).json({ message: "Inventory item not found" });
        }

        inventoryItem.stock = stock !== undefined ? stock : inventoryItem.stock;
        inventoryItem.minStock = minStock !== undefined ? minStock : inventoryItem.minStock;
        inventoryItem.status = status !== undefined ? status : inventoryItem.status;

        await inventoryItem.save();
        res.status(200).json(inventoryItem);
    } catch (error) {
        console.error("Error updating inventory:", error);
        res.status(500).json({ message: "Error updating inventory", error });
    }
};


// DELETE inventory for a product
exports.deleteInventory = async (req, res) => {
    const { id } = req.params;
    try {
        const deletedInventory = await Inventory.findByIdAndDelete(id);
        if (!deletedInventory) {
            return res.status(404).json({ message: "Inventory not found" });
        }
        res.status(200).json({ message: "Inventory deleted successfully" });
    } catch (error) {
        console.error("Error deleting inventory:", error);
        res.status(500).json({ message: "Error deleting inventory", error });
    }
};

// Get low stock items
exports.getLowStock = async (req, res) => {
    try {
        const lowStockItems = await Inventory.find({ $expr: { $lte: ["$stock", "$minStock"] } }).populate('productId', 'name');
        if (lowStockItems.length === 0) {
            return res.status(404).json({ message: "No low stock items found" });
        }
        res.status(200).json(lowStockItems);
    } catch (error) {
        console.error("Error fetching low stock items:", error);
        res.status(500).json({ message: "Error fetching low stock items", error });
    }
};
