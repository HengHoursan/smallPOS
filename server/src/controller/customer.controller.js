const db = require("../model");
const Customer = db.customer;

exports.getAllCustomers = async (req, res) => {
  try {
    const customers = await Customer.find();
    if (customers.length === 0) {
      return res.status(404).json({ message: "No customers found" });
    }
    res.status(200).json({
      success: true,
      message: "Customers retrieved successfully",
      customers: customers.map((customer) => customer.toJSON()),
    });
  } catch (error) {
    console.error("Error retrieving customers:", error);
    res
      .status(500)
      .json({ success: false, message: "Error retrieving customers", error });
  }
};

exports.getCustomerById = async (req, res) => {
  const { id } = req.params;
  try {
    const customer = await Customer.findById(id);
    if (!customer) {
      return res.status(404).json({ message: "Customer not found" });
    }
    res.status(200).json({
      success: true,
      message: "Customer retrieved successfully",
      customer: customer.toJSON(),
    });
  } catch (error) {
    console.error("Error retrieving customer:", error);
    res
      .status(500)
      .json({ sucess: true, message: "Error retrieving customer", error });
  }
};

exports.createCustomer = async (req, res) => {
  const { name, phone, email } = req.body;
  try {
    const newCustomer = new Customer({ name, phone, email });
    await newCustomer.save();
    res.status(201).json({
      success: true,
      message: "Customer created successfully",
    });
  } catch (error) {
    console.error("Error creating customer:", error);
    res
      .status(500)
      .json({ success: false, message: "Error creating customer", error });
  }
};

exports.updateCustomer = async (req, res) => {
  const { id } = req.params;
  const { name, phone, email, status } = req.body;
  try {
    const updatedCustomer = await Customer.findByIdAndUpdate(
      id,
      { name, phone, email, status },
      { new: true, runValidators: true }
    );
    if (!updatedCustomer) {
      return res.status(404).json({ message: "Customer not found" });
    }
    res.status(200).json({
      success: true,
      message: "Customer updated successfully",
    });
  } catch (error) {
    console.error("Error updating customer:", error);
    res
      .status(500)
      .json({ success: false, message: "Error updating customer", error });
  }
};

exports.deleteCustomer = async (req, res) => {
  const { id } = req.params;
  try {
    const deletedCustomer = await Customer.findByIdAndDelete(id);
    if (!deletedCustomer) {
      return res.status(404).json({ message: "Customer not found" });
    }
    res.status(200).json({
      sucess: true,
      message: "Customer deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting customer:", error);
    res
      .status(500)
      .json({ success: false, message: "Error deleting customer", error });
  }
};
