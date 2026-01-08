import { get, post } from "./api";

export const getAllProperties = async () => {
    try {
        const response = await get("/properties");
        return response.data; // Axios automatically parses JSON
    } catch (error) {
        console.error("Error fetching all properties:", error);
        throw error; // Propagate the error for component handling
    }
};

export const getPropertyDetails = async ({ id }) => {
    try {
        const response = await get(`/properties/${id}`);
        return response.data; // Axios automatically parses JSON
    } catch (error) {
        console.error("Error fetching property detail", error);
        throw error; // Propagate the error for component handling
    }
}