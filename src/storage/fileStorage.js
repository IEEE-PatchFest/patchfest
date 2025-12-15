import fs from "fs";
import path from "path";

const filePath = path.resolve("data.json");

const readFile = () => {
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify([]));
  }
  return JSON.parse(fs.readFileSync(filePath, "utf-8"));
};

const writeFile = (data) => {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
};

export const fileStorage = {
  getAll() {
    return readFile();
  },

  add(item) {
    const data = readFile();
    const newItem = { id: Date.now().toString(), ...item };
    data.push(newItem);
    writeFile(data);
    return newItem;
  },

  remove(id) {
    const data = readFile();
    const index = data.findIndex((item) => item.id === id);
    if (index === -1) return false;

    data.splice(index, 1);
    writeFile(data);
    return true;
  },
};
