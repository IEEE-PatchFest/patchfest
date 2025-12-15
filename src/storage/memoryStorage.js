import Storage from "./interface.js";

export default class MemoryStorage extends Storage {
  constructor() {
    super();
    this._items = new Map();
    this._nextId = 1;
  }

  async getAll() {
    return Array.from(this._items.values());
  }

  async get(id) {
    return this._items.get(String(id)) || null;
  }

  async create(item) {
    const id = String(this._nextId++);
    const stored = { id, ...item };
    this._items.set(id, stored);
    return stored;
  }

  async update(id, item) {
    id = String(id);
    if (!this._items.has(id)) return null;
    const updated = { id, ...item };
    this._items.set(id, updated);
    return updated;
  }

  async delete(id) {
    return this._items.delete(String(id));
  }
}
