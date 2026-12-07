const express = require("express")
const users_data = require("./MOCK_DATA.json")

const app = express()
const PORT = 8000

app.use(express.urlencoded({ extended: false }))

const requestCounts = {}

app.use((req, res, next) => {
    const ip = req.ip || req.socket.remoteAddress
    const currentTime = Date.now()

    if (!requestCounts[ip]) {
        requestCounts[ip] = { count: 1, startTime: currentTime }
    } else {
        if (currentTime - requestCounts[ip].startTime < 60000) {
            requestCounts[ip].count += 1
            if (requestCounts[ip].count > 5) {
                return res.status(429).json({ error: "too many requests" })
            }
        } else {
            requestCounts[ip].count = 1
            requestCounts[ip].startTime = currentTime
        }
    }
    next()
})

app.get("/api/users", (req, res) => {
    return res.json(users_data)
})

app.listen(PORT, () => {
    console.log(`server start at PORT ${PORT}`)
})
