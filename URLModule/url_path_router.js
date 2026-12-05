const http = require("http");
const url = require("url");

const mySer = http.createServer((req, res) => {
    if (req.url === "/favicon.ico") {
        return res.end();
    }
    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;

    switch (pathname) {
        case "/":
            res.end("Home page");
            break;
        case "/about":
            const name = parsedUrl.query.name || "Guest";
            res.end(`About page for ${name}`);
            break;
        case "/contact":
            res.end("Contact us page");
            break;
        default:
            res.end("404 Not Found");
            break;
    }
});

mySer.listen(8000, () => console.log("Server started with path router..."));
