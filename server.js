const http = require('http');
const MetricsCollector = require('./src/metrics-collector');
const PORT = process.env.PORT || 3000;
const ENV = process.env.NODE_ENV || 'production';
const VERSION = '1.1.0-dev';
const metrics = new MetricsCollector();

const server = http.createServer((req, res) => {
  metrics.recordRequest();
  if (req.url === '/health') {
    res.writeHead(200, {'Content-Type': 'application/json'});
    res.end(JSON.stringify({ status: 'ok', version: VERSION, environment: ENV, timestamp: new Date().toISOString() }));
  } else if (req.url === '/metrics') {
    res.writeHead(200, {'Content-Type': 'application/json'});
    res.end(JSON.stringify({ uptime: process.uptime(), memory: process.memoryUsage(), version: VERSION, stats: metrics.getStats() }));
  } else if (req.url === '/') {
    res.writeHead(200, {'Content-Type': 'text/html'});
    res.end('<h1>ForgeOps Test App v' + VERSION + '</h1><p>Environment: ' + ENV + '</p><p>Status: Running</p>');
  } else {
    res.writeHead(404);
    res.end('Not found');
  }
});

server.listen(PORT, () => console.log('Server running on port ' + PORT + ' (' + ENV + ')'));
