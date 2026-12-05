const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'sample.txt');

fs.writeFile(filePath, 'Hello from asynchronous file reader!', 'utf8', (writeErr) => {
  if (writeErr) {
    console.error('Error writing file:', writeErr);
    return;
  }

  fs.readFile(filePath, 'utf8', (readErr, data) => {
    if (readErr) {
      console.error('Error reading file:', readErr);
      return;
    }

    console.log('File content read successfully:');
    console.log(data);
  });
});
