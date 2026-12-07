const express = require("express")
const users_data = require("./MOCK_DATA.json")

const app = express()
const PORT = 8000

app.use(express.urlencoded({ extended: false }))

app.use((req, res, next) => {
    req.requestTime = Date.now()
    next()
})

app.get("/api/users", (dr, res) => {
    return res.json(users_data)
})

app.listen(PORT, () => {
    console.log(`server start at PORT ${PORT}`)
})
