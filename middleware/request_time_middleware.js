const express = require("express");

const app = express();
const PORT = 8000;

const addRequestTimestamp = (req, res, next) => {
    req.requestTime = Date.now();
    next();
};

app.use(addRequestTimestamp);

app.get("/time", (appReq, appRes) => {
    return appRes.json({
        message: "Request time fetched successfully",
        timestamp: appReq.requestTime
    });
});

app.listen(PORT, () => console.log(`Server running at PORT ${PORT}`));
