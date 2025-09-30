import { axiosInstance } from "../utils/axiosInstance";

// get all categories
export const getAllcategories = async () => {
  try {
    const { data } = await axiosInstance.get("/productCategories");
    return data;
  } catch (error) {
    console.log("Error while fetching categories", error);
    throw error;
  }
};

// createa a new category
export const createCategory = async (categoryData) => {
  try {
    await axiosInstance.post("/productCategories", categoryData);
  } catch (error) {
    console.log("Error while creating category", error);
    throw error;
  }
};

// update a category
export const updateCategory = async (categoryId, categoryData) => {
  try {
    await axiosInstance.put(`/productCategories/${categoryId}`, categoryData);
  } catch (error) {
    console.log("Error while updating category", error);
    throw error;
  }
};

// delete a category
export const deleteCategory = async (categoryId) => {
  try {
    await axiosInstance.delete(`/productCategories/${categoryId}`);
  } catch (error) {
    console.log("Error while deleting category", error);
    throw error;
  }
};
