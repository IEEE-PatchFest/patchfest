import { memoryStorage } from "./memoryStorage.js";
import { fileStorage } from "./fileStorage.js";

const storageType = process.env.STORAGE_TYPE || "memory";

let storage;

if (storageType === "file") {
  console.log("Using file storage");
  storage = fileStorage;
} else {
  console.log("Using in-memory storage");
  storage = memoryStorage;
}

export default storage;
