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
    age: {
        type: Number,
    },
});

const User = mongoose.model("user", userSchema);

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.get("/users/stats", async (req, res) => {
    try {
        const stats = await User.aggregate([
            {
                $group: {
                    _id: "$jobTitle",
                    count: { $sum: 1 },
                    avgAge: { $avg: "$age" }
                }
            }
        ]);
        return res.json({ stats });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
