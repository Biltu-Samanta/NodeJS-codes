const express = require('express');
const mongoose = require('mongoose');

const app = express();
const PORT = 8000;

mongoose.connect("mongodb://127.0.0.1:27017/my_data")
    .then(() => console.log("MongoDB connected..."))
    .catch((err) => console.log("MongoDB error", err));

const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
    },
    lastName: {
        type: String,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    jobTitle: {
        type: String,
    },
    isActive: {
        type: Boolean,
        default: true,
    },
});

const User = mongoose.model("user", userSchema);

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

const checkUserStatus = async (req, res, next) => {
    const userId = req.headers["x-user-id"];
    if (!userId) {
        return res.status(401).json({ msg: "User ID missing in headers" });
    }
    const user = await User.findById(userId);
    if (!user) {
        return res.status(404).json({ msg: "User not found" });
    }
    if (!user.isActive) {
        return res.status(403).json({ msg: "User is inactive" });
    }
    req.user = user;
    next();
};

app.get("/users/dashboard", checkUserStatus, async (req, res) => {
    return res.json({ msg: "Welcome to dashboard", email: req.user.email });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
