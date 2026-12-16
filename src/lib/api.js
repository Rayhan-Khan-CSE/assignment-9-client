
const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const apiFetch = async (endpoint, options = {}) => {
    try {
        if (!API_URL) {
            throw new Error("NEXT_PUBLIC_API_URL is missing in .env.local");
        }

        const response = await fetch(`${API_URL}${endpoint}`, {
            ...options,
            credentials: "include",
            headers: {
                "Content-Type": "application/json",
                ...options.headers,
            },
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(
                result.message || "Something went wrong!"
            );
        }

        return result;

    } catch (error) {
        console.error("API Error:", error);
        throw error;
    }
};
