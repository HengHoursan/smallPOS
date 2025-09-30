import { axiosInstance } from "../utils/axiosInstance";

// Register a new user
export const registerUser = async (userData) => {
  try {
    const { data } = await axiosInstance.post("/auth/register", userData);
    return data;
  } catch (error) {
    console.error("Error registering user:", error.message);
    throw error;
  }
};

// Login user
export const loginUser = async (credentials) => {
  try {
    const { data } = await axiosInstance.post("/auth/login", credentials);
    return data;
  } catch (error) {
    console.error("Error logging in user:", error.message);
    throw error;
  }
};

// Logout user
export const logoutUser = async () => {
  try {
    const { data } = await axiosInstance.post("/auth/logout");
    return data;
  } catch (error) {
    console.error("Error logging out user:", error.message);
    throw error;
  }
};

// Get current logged-in user
export const getCurrentUser = async () => {
  try {
    const { data } = await axiosInstance.get("/auth/me");
    return data;
  } catch (error) {
    console.error("Error fetching current user:", error.message);
    throw error;
  }
};

// Refresh access token
export const refreshToken = async () => {
  try {
    const { data } = await axiosInstance.post("/auth/refresh");
    return data;
  } catch (error) {
    console.error("Error refreshing access token:", error.message);
    throw error;
  }
};

// Get all users
export const getAllUsers = async () => {
  try {
    const { data } = await axiosInstance.get("/auth/users");
    return data;
  } catch (error) {
    console.error("Error fetching all users:", error.message);
    throw error;
  }
};

// Update user status
export const updateUserStatus = async (id, status) => {
  try {
    const { data } = await axiosInstance.put(
      `/auth/users/${id}?status=${status}`
    );
    return data;
  } catch (error) {
    console.error("Error updating user status:", error.message);
    throw error;
  }
};
