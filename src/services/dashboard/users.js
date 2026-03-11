import { post, get } from "../api";

/* Get all users */
export const getUsers = async () => {
    try {
        const response = await get('/admin/listUsers');
        return response.data; // Axios automatically parses JSON
    } catch (error) {
        console.error("Error getting users :", error);
        throw error; // Propagate the error for component handling
    }
};

/* Activate user */
export const activateUser = async (data) => {
    try {
        const response = await post('/admin/activateUserAccount', data);
        return response.data; // Axios automatically parses JSON
    } catch (error) {
        console.error("Error getting users :", error);
        throw error; // Propagate the error for component handling
    }
};

/* Suspend user */
export const suspendUser = async (data) => {
    try {
        const response = await post('/admin/suspendUserAccount', data);
        return response.data; // Axios automatically parses JSON
    } catch (error) {
        console.error("Error getting users :", error);
        throw error; // Propagate the error for component handling
    }
};

