import { promises as fs } from "fs";
import path from "path";

const dataPath = path.resolve("src/data/store.json");

async function readData() {
  try {
    const raw = await fs.readFile(dataPath, "utf-8");
    return JSON.parse(raw);
  } catch {
    throw new Error("Failed to read data file");
  }
}

async function writeData(data) {
  try {
    await fs.writeFile(dataPath, JSON.stringify(data, null, 2));
  } catch {
    throw new Error("Failed to write data file");
  }
}

export default {
  async getAll() {
    const data = await readData();
    return data.items;
  },

  async getById(id) {
    const data = await readData();
    return data.items.find(item => item.id === id);
  },

  async create(item) {
    const data = await readData();
    data.items.push(item);
    await writeData(data);
    return item;
  },

  async update(id, updates) {
    const data = await readData();
    const index = data.items.findIndex(item => item.id === id);

    if (index === -1) {
      throw new Error("Item not found");
    }

    data.items[index] = { ...data.items[index], ...updates };
    await writeData(data);
    return data.items[index];
  },

  async remove(id) {
    const data = await readData();
    const index = data.items.findIndex(item => item.id === id);

    if (index === -1) {
      throw new Error("Item not found");
    }

    return data.items.splice(index, 1)[0];
  }
};

