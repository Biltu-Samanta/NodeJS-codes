const express = require("express");

const app = express();

app.get("/", (req, res) => {
    return res.send("Welcome to the URL Parameters example!");
});

app.get("/users/:userId", (req, res) => {
    const { userId } = req.params;
    return res.json({
        message: "User retrieved successfully",
        userId: userId
    });
});

app.get("/products/:category/:productId", (req, res) => {
    const { category, productId } = req.params;
    return res.json({
        category: category,
        productId: productId
    });
});

app.listen(8000, () => {
    console.log("Sever start...");
});
