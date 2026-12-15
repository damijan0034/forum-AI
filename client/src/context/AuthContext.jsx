const checkAuth = async () => {
    try {
        const response = await api.get("/auth/me");

        console.log("ME MESSAGE:", error.message);
console.log("ME STATUS:", error.response?.status);
console.log("ME DATA:", error.response?.data);

        setUser(response.data);
    } catch (error) {
        console.log("ME ERROR:", error.response?.data);
        setUser(null);
    } finally {
        setLoading(false);
    }
};