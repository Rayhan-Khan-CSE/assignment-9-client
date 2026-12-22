
export const apiFetch = async (endpoint, options = {}) => {
    try {
        const headers = { ...options.headers };
        if (options.body instanceof FormData) {
            delete headers["Content-Type"];
        } else if (options.body) {
            headers["Content-Type"] = "application/json";
        }
        const response = await fetch(`/api/backend${endpoint}`, {
            ...options,
            credentials: "include",
            headers,
            cache: "no-store",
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
