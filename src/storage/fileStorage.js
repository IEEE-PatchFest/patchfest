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
    data.push(item);
    writeFile(data);
    return item;
  },
};
