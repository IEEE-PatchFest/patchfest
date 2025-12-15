import fileStorage from "./fileStorage.js";
import memoryStorage from "./memoryStorage.js";

const STORAGE_TYPE = process.env.STORAGE_TYPE || "file";

let storage;

switch (STORAGE_TYPE) {
  case "memory":
    console.log("Using in-memory storage");
    storage = memoryStorage;
    break;

  case "file":
  default:
    console.log("Using file-based storage");
    storage = fileStorage;
}

export default storage;
