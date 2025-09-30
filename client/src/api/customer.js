import { axiosInstance } from "../utils/axiosInstance";

// Get all customers
export const getAllCustomers = async () => {
  try {
    const { data } = await axiosInstance.get("/customers");
    return data;
  } catch (error) {
    console.error("Error fetching customers:", error.message);
    throw error;
  }
};

// Create a new customer
export const createCustomer = async (customerData) => {
  try {
    await axiosInstance.post("/customers", customerData);
  } catch (error) {
    console.error("Error creating customer:", error.message);
    throw error;
  }
};

// Update a customer
export const updateCustomer = async (customerId, customerData) => {
  try {
    await axiosInstance.put(`/customers/${customerId}`, customerData);
  } catch (error) {
    console.error("Error updating customer:", error.message);
    throw error;
  }
};

// Delete a customer
export const deleteCustomer = async (customerId) => {
  try {
    await axiosInstance.delete(`/customers/${customerId}`);
  } catch (error) {
    console.error("Error deleting customer:", error.message);
    throw error;
  }
};
