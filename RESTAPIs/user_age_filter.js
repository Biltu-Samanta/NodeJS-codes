const express = require("express")
const users_data = require("./MOCK_DATA.json")

const app = express()
const PORT = 8000

app.use(express.urlencoded({ extended: false }))

app.get("/api/users/filter", (req, res) => {
    const minAge = Number(req.query.min_age) || 0
    const filteredUsers = users_data.filter((user) => user.age >= minAge)
    return res.json(filteredUsers)
})

app.listen(PORT, () => {
    console.log(`server start at PORT ${PORT}`)
})
