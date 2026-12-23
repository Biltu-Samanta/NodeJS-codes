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

app.get("/users/search", async (req, res) => {
    const query = req.query.q;
    const job = req.query.job;

    const filter = {};
    if (query) {
        filter.$or = [
            { firstName: { $regex: query, $options: "i" } },
            { lastName: { $regex: query, $options: "i" } },
            { email: { $regex: query, $options: "i" } },
        ];
    }
    if (job) {
        filter.jobTitle = { $regex: job, $options: "i" };
    }

    try {
        const users = await User.find(filter);
        return res.json({
            count: users.length,
            data: users,
        });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
