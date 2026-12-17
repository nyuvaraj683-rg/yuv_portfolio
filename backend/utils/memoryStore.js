const crypto = require('crypto');
const mongoose = require('mongoose');

const collections = new Map();

function getCollection(name) {
  if (!collections.has(name)) {
    collections.set(name, []);
  }
  return collections.get(name);
}

function matchesQuery(doc, query = {}) {
  if (!query || Object.keys(query).length === 0) return true;

  return Object.entries(query).every(([key, value]) => {
    if (key === '$or' && Array.isArray(value)) {
      return value.some((subQuery) => matchesQuery(doc, subQuery));
    }
    return String(doc[key]) === String(value);
  });
}

function applySelect(doc, selectExpr) {
  if (!doc || !selectExpr) return doc;
  const copy = { ...doc };
  const parts = String(selectExpr).trim().split(/\s+/);
  for (const part of parts) {
    if (part.startsWith('-')) {
      delete copy[part.slice(1)];
    }
  }
  return copy;
}

function createQuery(resolveFn) {
  let sortSpec = null;
  let selectSpec = null;

  const exec = async () => {
    let result = await resolveFn();
    if (Array.isArray(result) && sortSpec) {
      const [[field, dir]] = Object.entries(sortSpec);
      result = [...result].sort((a, b) => {
        const av = a[field] instanceof Date ? a[field].getTime() : a[field];
        const bv = b[field] instanceof Date ? b[field].getTime() : b[field];
        if (av === bv) return 0;
        return dir === -1 ? (av < bv ? 1 : -1) : (av > bv ? 1 : -1);
      });
    } else if (result && !Array.isArray(result) && selectSpec) {
      result = applySelect(result, selectSpec);
    }
    return result;
  };

  return {
    sort(spec) {
      sortSpec = spec;
      return this;
    },
    select(spec) {
      selectSpec = spec;
      return this;
    },
    then(onFulfilled, onRejected) {
      return exec().then(onFulfilled, onRejected);
    },
    catch(onRejected) {
      return exec().catch(onRejected);
    },
  };
}

function createModelWithFallback(mongooseModel, collectionName, options = {}) {
  const isConnected = () => mongoose.connection.readyState === 1;

  const memoryApi = {
    find(query = {}) {
      return createQuery(async () => {
        const items = getCollection(collectionName);
        return items.filter((doc) => matchesQuery(doc, query)).map((d) => ({ ...d }));
      });
    },
    findOne(query = {}) {
      return createQuery(async () => {
        const items = getCollection(collectionName);
        const found = items.find((doc) => matchesQuery(doc, query));
        return found || null;
      });
    },
    findById(id) {
      return createQuery(async () => {
        const items = getCollection(collectionName);
        const found = items.find((doc) => String(doc._id) === String(id));
        return found || null;
      });
    },
    async create(data) {
      const items = getCollection(collectionName);
      const now = new Date();
      let doc = {
        _id: crypto.randomBytes(12).toString('hex'),
        ...data,
        createdAt: data.createdAt || now,
        updatedAt: data.updatedAt || now,
      };
      if (typeof options.prepareDoc === 'function') {
        doc = await options.prepareDoc(doc);
      }
      items.push(doc);
      return doc;
    },
    async findByIdAndUpdate(id, update, _opts) {
      const items = getCollection(collectionName);
      const index = items.findIndex((doc) => String(doc._id) === String(id));
      if (index === -1) return null;
      const updated = {
        ...items[index],
        ...update,
        _id: items[index]._id,
        updatedAt: new Date(),
      };
      items[index] = updated;
      return updated;
    },
    async findByIdAndDelete(id) {
      const items = getCollection(collectionName);
      const index = items.findIndex((doc) => String(doc._id) === String(id));
      if (index === -1) return null;
      const [deleted] = items.splice(index, 1);
      return deleted;
    },
  };

  return new Proxy(mongooseModel, {
    get(target, prop) {
      if (!isConnected() && prop in memoryApi) {
        return memoryApi[prop];
      }
      const value = target[prop];
      return typeof value === 'function' ? value.bind(target) : value;
    },
  });
}

module.exports = { createModelWithFallback };
