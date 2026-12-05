const EventEmitter = require('events');

class DataProcessor extends EventEmitter {
  process(data) {
    this.emit('start', data);
    try {
      if (!data) {
        throw new Error('Data is required');
      }
      const processed = data.toUpperCase();
      this.emit('success', processed);
    } catch (err) {
      this.emit('error', err);
    } finally {
      this.emit('end');
    }
  }
}

const processor = new DataProcessor();

processor.on('start', (data) => {
  console.log('Started processing:', data);
});

processor.on('success', (result) => {
  console.log('Successfully processed:', result);
});

processor.on('error', (err) => {
  console.error('Processing error:', err.message);
});

processor.on('end', () => {
  console.log('Processing finished.');
});

processor.process('hello advanced node');
processor.process(null);
