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


    const log = `${time} [${req.method}] ${req.url} : New Request Received\n`;


    fs.appendFile("log.txt", log, (err) => {
        if (err) {
            console.error("Log error:", err);
        }

        switch (myUrl.pathname) {
            case "/":
                res.writeHead(200, { "Content-Type": "text/plain" });
                res.end("Welcome to the Home Page!");
                break;

            case "/about":
                const username = myUrl.query.name || "Guest";
                res.writeHead(200, { "Content-Type": "text/plain" });
                res.end(`Hello, ${username}! Welcome to the About page.`);
                break;

            case "/search":
                const query = myUrl.query.q || "nothing";
                res.writeHead(200, { "Content-Type": "text/plain" });
                res.end(`You searched for: ${query}`);
                break;

            case "/contact":
                res.writeHead(200, { "Content-Type": "text/plain" });
                res.end("Contact us at support@example.com");
                break;

            default:
                res.writeHead(404, { "Content-Type": "text/plain" });
                res.end("404 - Page Not Found");
                break;
        }
    });
});

const PORT = 8000;
myServer.listen(PORT, () => {
    console.log(`Server started on http://localhost:${PORT}`);
});
