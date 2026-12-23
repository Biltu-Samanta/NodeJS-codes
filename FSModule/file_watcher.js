const fs = require("fs");

const targetFile = "./monitored.txt";

if (!fs.existsSync(targetFile)) {
    fs.writeFileSync(targetFile, "Initial content\n");
}

fs.watch(targetFile, (eventType, filename) => {
    if (filename) {
        console.log(`Event: ${eventType} on ${filename}`);
        const updatedContent = fs.readFileSync(targetFile, "utf-8");
        console.log(`Current Content:\n${updatedContent}`);
    }
});

setTimeout(() => {
    fs.appendFileSync(targetFile, "Appended new log entry\n");
}, 2000);
