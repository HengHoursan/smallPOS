import { capitalize } from "vue";
import { axiosInstance } from "../utils/axiosInstance";

// get all units
export const getAllUnits = async () => {
  try {
    const { data } = await axiosInstance.get("/units");
    return data;
  } catch (error) {
    console.log("Error while fetching units", error);
    throw error;
  }
};
// createa a new unit
export const createUnit = async (unitData) => {
  try {
    await axiosInstance.post("/units", unitData);
  } catch (error) {
    console.log("Error while creating unit", error);
    throw error;
  }
};

// update a unit
export const updateUnit = async (unitId, unitData) => {
  try {
    await axiosInstance.put(`/units/${unitId}`, unitData);
  } catch (error) {
    console.log("Error while updating unit", error);
    throw error;
  }
};

// delete a unit
export const deleteUnit = async (unitId) => {
  try {
    await axiosInstance.delete(`/units/${unitId}`);
  } catch (error) {
    console.log("Error while deleting unit", error);
    throw error;
  }
};
