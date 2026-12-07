const http = require("http");
const fs = require("fs");
const url = require("url");

const myServer = http.createServer((req, res) => {
    if (req.url === "/favicon.ico") return res.end();

    const time = new Date().toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
    });

    const myUrl = url.parse(req.url, true);
    const log = `${time} [${req.method}] ${myUrl.pathname} : API Request Received\n`;

    fs.appendFile("apiLog.txt", log, (err) => {
        if (err) {
            console.error("Log error:", err);
        }

        switch (myUrl.pathname) {
            case "/api/status":
                res.writeHead(200, { "Content-Type": "application/json" });
                res.end(JSON.stringify({ status: "success", message: "Server is running", uptime: process.uptime() }));
                break;

            case "/api/echo":
                const message = myUrl.query.message || "Hello";
                res.writeHead(200, { "Content-Type": "application/json" });
                res.end(JSON.stringify({ echoed: message }));
                break;

            default:
                res.writeHead(404, { "Content-Type": "application/json" });
                res.end(JSON.stringify({ error: "Not Found" }));
                break;
        }
    });
});

const PORT = 8000;
myServer.listen(PORT, () => {
    console.log(`Server started on http://localhost:${PORT}`);
});
