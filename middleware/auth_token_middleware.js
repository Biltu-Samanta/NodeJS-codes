const express = require("express");

const app = express();
const PORT = 8000;

const checkAuthToken = (req, res, next) => {
    const token = req.headers["authorization"];
    if (!token) {
        return res.status(401).json({ error: "Unauthorized access, token missing" });
    }
    if (token !== "Bearer secret123") {
        return res.status(403).json({ error: "Invalid token provided" });
    }
    req.user = { role: "admin", username: "biltu" };
    next();
};

app.use(express.json());

app.use(checkAuthToken);

app.get("/dashboard", (req, res) => {
    return res.json({ message: "Welcome to secure dashboard", user: req.user });
});

app.listen(PORT, () => console.log(`Server running at PORT ${PORT}`));
