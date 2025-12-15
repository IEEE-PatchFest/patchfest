let data = [];

export const memoryStorage = {
  getAll() {
    return data;
  },

  add(item) {
    const newItem = { id: Date.now().toString(), ...item };
    data.push(newItem);
    return newItem;
  },

  remove(id) {
    const index = data.findIndex((item) => item.id === id);
    if (index === -1) return false;

    data.splice(index, 1);
    return true;
  },
};
