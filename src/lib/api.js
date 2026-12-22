
const API_URL = process.env.NEXT_PUBLIC_API_URL;
export const apiFetch = async (endpoint, options = {}) => {
    try {
        if (!API_URL) {
            throw new Error("API URL is missing!");
        }
        const headers = { ...options.headers };
        if (options.body instanceof FormData) {
            delete headers["Content-Type"];
        } else {
            headers["Content-Type"] = "application/json";
        }
        const response = await fetch(`${API_URL}${endpoint}`, {
            ...options,
            credentials: "include",
            headers,
        });
        const result = await response.json();
        if (!response.ok) {
            throw new Error(result.message || "Something went wrong!");
        }
        return result;
    } catch (error) {
        console.error("API Error:", error);
        throw error;
    }
};
