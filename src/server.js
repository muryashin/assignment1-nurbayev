const http = require('http');
const route = require('./router');
const { fail } = require('./utils');

const port = process.env.PORT || 3000;

const server = http.createServer(async (req, res) => {
  const start = Date.now();
  res.on('finish', () => {
    const time = new Date().toISOString();
    const path = req.url.split('?')[0];
    console.log(`[${time}] ${req.method} ${path} ${res.statusCode} - ${Date.now() - start}ms`);
  });

  try {
    await route(req, res);
  } catch (error) {
    console.error(error.message);
    if (!res.headersSent) fail(res, 500, 'Internal server error');
  }
});

server.listen(port, () => console.log(`Contacts API running on port ${port}`));
