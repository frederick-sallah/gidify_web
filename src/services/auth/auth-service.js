import { post } from "../api";

/* User registration */
export const userRegistration = async (formData) => {
    try {
        const response = await post('/auth/register', formData);
        return response.data; // Axios automatically parses JSON
    } catch (error) {
        console.error("Error login into account:", error);
        throw error; // Propagate the error for component handling
    }
};
