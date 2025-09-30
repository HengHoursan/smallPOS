const db = require("../model");
const Unit = db.unit;

// GET all units
exports.getAllUnits = async (req, res) => {
  try {
    const units = await Unit.find();
    if (units.length === 0) {
      return res.status(404).json({ message: "No units found" });
    }
    res.status(200).json({
      success: true,
      message: "Units retrieved successfully",
      units: units.map((unit) => unit.toJSON()),
    });
  } catch (error) {
    console.error("Error retrieving units:", error);
    res
      .status(500)
      .json({ success: false, message: "Error retrieving units", error });
  }
};

// GET unit by ID
exports.getUnitById = async (req, res) => {
  const { id } = req.params;
  try {
    const unit = await Unit.findById(id);
    if (!unit) {
      return res.status(404).json({ message: "Unit not found" });
    }
    res.status(200).json({
      sucess: true,
      message: "Unit retrieved successfully",
      unit: unit.toJSON(),
    });
  } catch (error) {
    console.error("Error retrieving unit:", error);
    res.status(500).json({ message: "Error retrieving unit", error });
  }
};

// CREATE unit
exports.createUnit = async (req, res) => {
  const { name, abbreviation } = req.body;
  try {
    const newUnit = new Unit({
      name,
      abbreviation,
    });

    await newUnit.save();
    res.status(201).json({
      success: true,
      message: "Unit created successfully",
    });
  } catch (error) {
    console.error("Error creating unit:", error);
    res
      .status(500)
      .json({ success: false, message: "Error creating unit", error });
  }
};

// UPDATE unit
exports.updateUnit = async (req, res) => {
  const { id } = req.params;
  const { name, abbreviation } = req.body;
  try {
    let unit = await Unit.findById(id);
    if (!unit) {
      return res.status(404).json({ message: "Unit not found" });
    }
    const data = {
      name: name || unit.name,
      abbreviation: abbreviation || unit.abbreviation,
    };
    unit = await Unit.findByIdAndUpdate(id, data, { new: true });
    res.status(200).json({
      success: true,
      message: "Unit updated successfully",
    });
  } catch (error) {
    console.error("Error updating unit:", error);
    res
      .status(500)
      .json({ success: false, message: "Error updating unit", error });
  }
};

// DELETE unit
exports.deleteUnit = async (req, res) => {
  const { id } = req.params;
  try {
    const unit = await Unit.findById(id);
    if (!unit) {
      return res.status(404).json({ message: "Unit not found" });
    }
    await Unit.findByIdAndDelete(id);
    res
      .status(200)
      .json({ susuccess: true, message: "Unit deleted successfully" });
  } catch (error) {
    console.error("Error deleting unit:", error);
    res
      .status(500)
      .json({ success: false, message: "Error deleting unit", error });
  }
};
