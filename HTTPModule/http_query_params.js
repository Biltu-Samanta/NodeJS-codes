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
    const log = `${time} [${req.method}] ${myUrl.pathname} : Query Params Request
`;

    fs.appendFile("log.txt", log, (err) => {
        if (err) {
            console.error("Log error:", err);
        }

        switch (myUrl.pathname) {
            case "/calculate":
                const a = parseFloat(myUrl.query.a) || 0;
                const b = parseFloat(myUrl.query.b) || 0;
                const sum = a + b;
                res.writeHead(200, { "Content-Type": "application/json" });
                res.end(JSON.stringify({ num1: a, num2: b, result: sum }));
                break;

            case "/greet":
                const firstName = myUrl.query.first || "John";
                const lastName = myUrl.query.last || "Doe";
                res.writeHead(200, { "Content-Type": "text/plain" });
                res.end(`Hello, ${firstName} ${lastName}!`);
                break;

            default:
                res.writeHead(404, { "Content-Type": "text/plain" });
                res.end("Endpoint not found");
                break;
        }
    });
});

const PORT = 8000;
myServer.listen(PORT, () => {
    console.log(`Server started on http://localhost:${PORT}`);
});
