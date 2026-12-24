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
    const log = `${time} [${req.method}] ${myUrl.pathname} : Headers Request Received\n`;

    fs.appendFile("log.txt", log, (err) => {
        if (err) {
            console.error("Log error:", err);
        }

        switch (myUrl.pathname) {
            case "/html":
                res.writeHead(200, {
                    "Content-Type": "text/html",
                    "X-Custom-Header": "NodeJS-Server",
                });
                res.end("<h1>Welcome to HTML Response</h1>");
                break;

            case "/json":
                res.writeHead(200, {
                    "Content-Type": "application/json",
                    "X-Custom-Header": "NodeJS-Server",
                });
                res.end(JSON.stringify({ message: "Hello JSON", timestamp: Date.now() }));
                break;

            default:
                res.writeHead(404, {
                    "Content-Type": "text/plain",
                });
                res.end("Page not found");
                break;
        }
    });
});

const PORT = 8000;
myServer.listen(PORT, () => {
    console.log(`Server started on http://localhost:${PORT}`);
});
