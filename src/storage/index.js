import FileStorage from "./fileStorage.js";
import MemoryStorage from "./memoryStorage.js";


export default function getStorage() {
  const key = (process.env.STORAGE || "file").toLowerCase();
  if (key === "memory" || key === "mem") {
    return new MemoryStorage();
  }
  return new FileStorage();
}
