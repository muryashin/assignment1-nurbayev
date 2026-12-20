const fs = require('fs/promises');
const path = require('path');

const folder = path.join(__dirname, '..', 'data');
const file = path.join(folder, 'contacts.json');

async function readAll() {
  try {
    const contacts = JSON.parse(await fs.readFile(file, 'utf8'));
    if (!Array.isArray(contacts)) throw new Error('Expected an array of contacts');
    return contacts;
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    await fs.mkdir(folder, { recursive: true });
    try {
      await fs.writeFile(file, '[]\n', { flag: 'wx' });
    } catch (creationError) {
      if (creationError.code !== 'EEXIST') throw creationError;
    }
    return JSON.parse(await fs.readFile(file, 'utf8'));
  }
}

async function writeAll(contacts) {
  await fs.mkdir(folder, { recursive: true });
  // Readers only see the new file once the entire array has been written.
  await fs.writeFile(file + '.tmp', JSON.stringify(contacts, null, 2) + '\n');
  await fs.rename(file + '.tmp', file);
}

// Finish one read-modify-write operation before starting the next one.
let pending = Promise.resolve();
function queueWrite(operation) {
  const result = pending.then(operation);
  pending = result.catch(() => {});
  return result;
}

module.exports = { readAll, writeAll, queueWrite };
