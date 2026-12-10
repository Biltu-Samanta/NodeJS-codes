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
});

const User = mongoose.model("user", userSchema);

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.get("/users/paginated", async (req, res) => {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;
    const skip = (page - 1) * limit;

    try {
        const users = await User.find({}).skip(skip).limit(limit);
        const total = await User.countDocuments({});
        return res.json({
            total,
            page,
            pages: Math.ceil(total / limit),
            data: users,
        });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
