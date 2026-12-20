const handlers = require('./handlers');
const { queueWrite } = require('./storage');
const { fail } = require('./utils');

function notAllowed(res, methods) {
  fail(res, 405, 'Method not allowed', undefined, { Allow: methods });
}

function route(req, res) {
  const url = new URL(req.url, 'http://localhost');
  const path = url.pathname;
  const method = req.method;

  if (path === '/') {
    if (method === 'GET') return handlers.info(res);
    return notAllowed(res, 'GET');
  }

  if (path === '/api/contacts') {
    if (method === 'GET') return handlers.list(res, url.searchParams.get('group'));
    if (method === 'POST') return queueWrite(() => handlers.create(req, res));
    return notAllowed(res, 'GET, POST');
  }

  const parts = path.split('/');
  if (parts.length === 4 && parts[1] === 'api' && parts[2] === 'contacts' && parts[3]) {
    const id = parts[3];
    if (method === 'GET') return handlers.getOne(res, id);
    if (method === 'PUT' || method === 'PATCH') {
      return queueWrite(() => handlers.update(req, res, id));
    }
    if (method === 'DELETE') return queueWrite(() => handlers.remove(res, id));
    return notAllowed(res, 'GET, PUT, PATCH, DELETE');
  }

  fail(res, 404, 'Route not found');
}

module.exports = route;
