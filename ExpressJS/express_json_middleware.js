const express = require("express");

const app = express();

app.use(express.json());

app.post("/api/user", (req, res) => {
    const userData = req.body;
    return res.status(201).json({
        message: "User created successfully",
        data: userData
    });
});

app.listen(8000, () => {
    console.log("Sever start...");
});
