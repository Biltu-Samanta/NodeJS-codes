const express = require("express");

const app = express();
const PORT = 8000;

const requestLogger = (req, res, next) => {
    console.log(`${req.method} request made to ${req.url}`);
    next();
};

app.use(requestLogger);

app.get("/", (req, res) => {
    return res.json({ message: "Hello from logger middleware example" });
});

app.listen(PORT, () => console.log(`Server running at PORT ${PORT}`));
