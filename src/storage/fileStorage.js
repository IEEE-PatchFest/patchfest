import fs from "fs/promises";
import path from "path";
import Storage from "./interface.js";

const DATA_DIR = path.resolve(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "db.json");

async function ensureDb() {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    try {
      await fs.access(DB_FILE);
    } catch {
      await fs.writeFile(DB_FILE, JSON.stringify([]));
    }
  } catch (err) {
    throw err;
  }
}

async function readDb() {
  await ensureDb();
  const txt = await fs.readFile(DB_FILE, "utf8");
  try {
    return JSON.parse(txt || "[]");
  } catch {
    return [];
  }
}

async function writeDb(items) {
  await ensureDb();
  await fs.writeFile(DB_FILE, JSON.stringify(items, null, 2));
}

export default class FileStorage extends Storage {
  constructor() {
    super();
  }

  async getAll() {
    return await readDb();
  }

  async get(id) {
    const items = await readDb();
    return items.find((i) => String(i.id) === String(id)) || null;
  }

  async create(item) {
    const items = await readDb();
    const nextId = items.reduce((max, it) => Math.max(max, Number(it.id || 0)), 0) + 1;
    const stored = { id: String(nextId), ...item };
    items.push(stored);
    await writeDb(items);
    return stored;
  }

  async update(id, item) {
    const items = await readDb();
    const idx = items.findIndex((i) => String(i.id) === String(id));
    if (idx === -1) return null;
    const updated = { id: String(id), ...item };
    items[idx] = updated;
    await writeDb(items);
    return updated;
  }

  async delete(id) {
    const items = await readDb();
    const idx = items.findIndex((i) => String(i.id) === String(id));
    if (idx === -1) return false;
    items.splice(idx, 1);
    await writeDb(items);
    return true;
  }
}
