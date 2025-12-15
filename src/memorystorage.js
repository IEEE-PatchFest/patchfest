let items = [];

export default {
  async getAll() {
    return items;
  },

  async getById(id) {
    return items.find(item => item.id === id);
  },

  async create(item) {
    items.push(item);
    return item;
  },

  async update(id, updates) {
    const index = items.findIndex(item => item.id === id);

    if (index === -1) {
      throw new Error("Item not found");
    }

    items[index] = { ...items[index], ...updates };
    return items[index];
  },

  async remove(id) {
    const index = items.findIndex(item => item.id === id);

    if (index === -1) {
      throw new Error("Item not found");
    }

    return items.splice(index, 1)[0];
  }
};
