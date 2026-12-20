const { randomUUID } = require('crypto');
const { readAll, writeAll } = require('./storage');
const { sendJson, fail, parseBody } = require('./utils');
const validate = require('./validate');

function info(res) {
  sendJson(res, 200, { data: {
    fullName: 'Nurbayev Murager',
    group: 'SE-2532',
    variant: 8,
    resource: 'contacts',
    endpoints: [
      'GET /', 'GET /api/contacts', 'GET /api/contacts/:id',
      'POST /api/contacts', 'PUT /api/contacts/:id',
      'PATCH /api/contacts/:id', 'DELETE /api/contacts/:id'
    ]
  } });
}

async function list(res, group) {
  let data = await readAll();
  if (group !== null) {
    data = data.filter(contact => contact.group?.toLowerCase() === group.toLowerCase());
  }
  sendJson(res, 200, { count: data.length, data });
}

async function getOne(res, id) {
  const contacts = await readAll();
  const contact = contacts.find(item => item.id === id);
  if (!contact) return fail(res, 404, 'Contact not found');
  sendJson(res, 200, { data: contact });
}

async function readFields(req, res, partial = false) {
  const { body, problem } = await parseBody(req);
  if (problem) return fail(res, 400, problem);

  const { fields, errors } = validate(body, partial);
  if (errors.length) return fail(res, 400, 'Validation failed', errors);
  return fields;
}

async function create(req, res) {
  const fields = await readFields(req, res);
  if (!fields) return;

  const contacts = await readAll();
  const now = new Date().toISOString();
  const contact = { id: randomUUID(), ...fields, createdAt: now, updatedAt: now };
  contacts.push(contact);
  await writeAll(contacts);
  sendJson(res, 201, { data: contact }, { Location: '/api/contacts/' + contact.id });
}

async function update(req, res, id) {
  const contacts = await readAll();
  const index = contacts.findIndex(item => item.id === id);
  if (index === -1) return fail(res, 404, 'Contact not found');

  const partial = req.method === 'PATCH';
  const fields = await readFields(req, res, partial);
  if (!fields) return;

  const old = contacts[index];
  // PUT replaces editable fields. PATCH starts with the existing contact.
  const base = partial ? old : { id: old.id, createdAt: old.createdAt };
  contacts[index] = { ...base, ...fields, updatedAt: new Date().toISOString() };
  await writeAll(contacts);
  sendJson(res, 200, { data: contacts[index] });
}

async function remove(res, id) {
  const contacts = await readAll();
  const index = contacts.findIndex(item => item.id === id);
  if (index === -1) return fail(res, 404, 'Contact not found');

  contacts.splice(index, 1);
  await writeAll(contacts);
  sendJson(res, 204);
}

module.exports = { info, list, getOne, create, update, remove };
