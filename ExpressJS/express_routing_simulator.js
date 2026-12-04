const http = require('http');

class Router {
  constructor() {
    this.routes = {
      GET: {},
      POST: {}
    };
  }

  get(path, handler) {
    this.routes.GET[path] = handler;
  }

  post(path, handler) {
    this.routes.POST[path] = handler;
  }

  handle(req, res) {
    const methodRoutes = this.routes[req.method];
    if (methodRoutes && methodRoutes[req.url]) {
      methodRoutes[req.url](req, res);
    } else {
      res.statusCode = 404;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ error: 'Not Found' }));
    }
  }
}

const app = new Router();

app.get('/', (req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify({ message: 'Welcome to the Express Router Simulator' }));
});

app.get('/api/data', (req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify({ items: [1, 2, 3, 4, 5] }));
});

app.post('/api/data', (req, res) => {
  let body = '';
  req.on('data', chunk => {
    body += chunk;
  });
  req.on('end', () => {
    res.statusCode = 201;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ received: JSON.parse(body), status: 'Created' }));
  });
});

const server = http.createServer((req, res) => {
  app.handle(req, res);
});

if (require.main === module) {
  const PORT = 3000;
  server.listen(PORT, () => {
    console.log('Server running on port ' + PORT);
    server.close();
  });
}

module.exports = Router;
