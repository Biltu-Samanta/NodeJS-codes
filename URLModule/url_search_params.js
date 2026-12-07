const http = require("http");
const url = require("url");

const mySer = http.createServer((req, res) => {
    if (req.url === "/favicon.ico") {
        return res.end();
    }
    const parsedUrl = new url.URL(req.url, "http://" + req.headers.host);
    const searchParams = parsedUrl.searchParams;
    const category = searchParams.get("category");
    const sort = searchParams.get("sort");

    res.end(`Category: ${category || "All"}, Sort: ${sort || "None"}`);
});

mySer.listen(8000, () => console.log("Server started with search params..."));
