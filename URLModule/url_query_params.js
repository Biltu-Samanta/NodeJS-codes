const http = require("http");
const url = require("url");

const mySer = http.createServer((req, res) => {
    if (req.url === "/favicon.ico") {
        return res.end();
    }
    const parsedUrl = url.parse(req.url, true);
    const queryParams = parsedUrl.query;
    console.log(queryParams);
    res.end("Query parameters logged to console...");
});

mySer.listen(8080, () => console.log("Server started with query parser..."));
