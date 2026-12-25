const express = require('express')

const app = express()

app.get("/", (req, res) => {
    const userAgent = req.headers['user-agent']
    const customHeader = req.headers['x-custom-header']
    return res.json({ userAgent, customHeader })
})

app.listen(8000, () => console.log("Server is running..."))
