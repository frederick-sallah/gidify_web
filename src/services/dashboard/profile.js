import { post } from "../api";

/* Get user profile */
export const getProfile = async () => {
    try {
        const response = await post('/dashboard/profile');
        return response.data; // Axios automatically parses JSON
    } catch (error) {
        console.error("Error getting profile :", error);
        throw error; // Propagate the error for component handling
    }
};

/* Update user personal info */
export const updatePersonalInfo = async (formData) => {
    try {
        const response = await post('/dashboard/updatePersonalInfo', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data; // Axios automatically parses JSON
    } catch (error) {
        console.error("Error updating personal info:", error);
        throw error; // Propagate the error for component handling
    }
};

/* Update user financial info */
export const updateFinancialInfo = async (formData) => {
    try {
        const response = await post('/dashboard/updateFinancialInfo', formData);
        return response.data; // Axios automatically parses JSON
    } catch (error) {
        console.error("Error updating financial info:", error);
        throw error; // Propagate the error for component handling
    }
};