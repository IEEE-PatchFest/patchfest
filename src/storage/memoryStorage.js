let data = [];

export const memoryStorage = {
  getAll() {
    return data;
  },

  add(item) {
    data.push(item);
    return item;
  },
};
