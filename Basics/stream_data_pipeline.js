const { Readable, Writable, Transform } = require('stream');

const readableStream = new Readable({
  read() {
    this.push('apple\n');
    this.push('banana\n');
    this.push('cherry\n');
    this.push(null);
  }
});

const upperCaseTransform = new Transform({
  transform(chunk, encoding, callback) {
    callback(null, chunk.toString().toUpperCase());
  }
});

const writableStream = new Writable({
  write(chunk, encoding, callback) {
    process.stdout.write(`Processed chunk: ${chunk.toString()}`);
    callback();
  }
});

readableStream
  .pipe(upperCaseTransform)
  .pipe(writableStream);
