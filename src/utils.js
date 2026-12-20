function sendJson(res, status, payload, headers = {}) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', ...headers });
  res.end(status === 204 ? undefined : JSON.stringify(payload));
}

function fail(res, status, message, details, headers) {
  const error = { status, message };
  if (details) error.details = details;
  sendJson(res, status, { error }, headers);
}

async function parseBody(req) {
  req.setEncoding('utf8');
  let raw = '';
  for await (const chunk of req) raw += chunk;
  let body;
  try {
    body = JSON.parse(raw);
  } catch {
    return { problem: 'Invalid JSON' };
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { problem: 'Expected a JSON object' };
  }
  return { body };
}

module.exports = { sendJson, fail, parseBody };
