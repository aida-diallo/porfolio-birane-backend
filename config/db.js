const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const dataDir = path.join(__dirname, '..', 'data');

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

function getFilePath(collection) {
  return path.join(dataDir, `${collection}.json`);
}

function readCollection(collection) {
  const filePath = getFilePath(collection);
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, '[]');
    return [];
  }
  const data = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(data);
}

function writeCollection(collection, data) {
  fs.writeFileSync(getFilePath(collection), JSON.stringify(data, null, 2));
}

function generateId() {
  return crypto.randomBytes(12).toString('hex');
}

function findAll(collection, sort) {
  let data = readCollection(collection);
  if (sort) {
    data.sort((a, b) => {
      for (const [key, dir] of Object.entries(sort)) {
        const valA = a[key] ?? 0;
        const valB = b[key] ?? 0;
        if (valA < valB) return dir === 1 ? -1 : 1;
        if (valA > valB) return dir === 1 ? 1 : -1;
      }
      return 0;
    });
  }
  return data;
}

function findOne(collection, query = {}) {
  const data = readCollection(collection);
  return data.find(item => {
    return Object.entries(query).every(([key, val]) => item[key] === val);
  }) || null;
}

function findById(collection, id) {
  const data = readCollection(collection);
  return data.find(item => item._id === id) || null;
}

function create(collection, doc) {
  const data = readCollection(collection);
  const now = new Date().toISOString();
  const newDoc = { _id: generateId(), ...doc, createdAt: now, updatedAt: now };
  data.push(newDoc);
  writeCollection(collection, data);
  return newDoc;
}

function updateById(collection, id, updates) {
  const data = readCollection(collection);
  const index = data.findIndex(item => item._id === id);
  if (index === -1) return null;
  data[index] = { ...data[index], ...updates, updatedAt: new Date().toISOString() };
  writeCollection(collection, data);
  return data[index];
}

function deleteById(collection, id) {
  const data = readCollection(collection);
  const filtered = data.filter(item => item._id !== id);
  writeCollection(collection, filtered);
  return filtered.length < data.length;
}

module.exports = { findAll, findOne, findById, create, updateById, deleteById, readCollection, writeCollection };
