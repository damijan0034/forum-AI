const checkAuth = async () => {
    try {
        const response = await api.get("/auth/me");

        console.log("ME RESPONSE:", response.data);

        setUser(response.data);
    } catch (error) {
        console.log("ME ERROR:", error.response?.data);
        setUser(null);
    } finally {
        setLoading(false);
    }
};