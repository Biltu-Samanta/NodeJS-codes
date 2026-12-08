const express = require('express')

const app = express()

app.get("/", (req, res) => {
    res.setHeader("X-Custom-Header", "NodeJSCodes")
    res.setHeader("Content-Type", "application/json")
    return res.json({ message: "Headers configured successfully" })
})

app.listen(8000, () => console.log("Server is running..."))
