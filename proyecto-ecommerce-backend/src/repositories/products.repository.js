import ProductModel from '../dao/models/product.model.js';

export default class ProductsRepository {
  constructor() {
    this.model = ProductModel;
  }

  async getAll() {
    return this.model.find().lean();
  }

  async getById(id) {
    return this.model.findById(id).lean();
  }

  async create(data) {
    return this.model.create(data);
  }

  async update(id, data) {
    return this.model.findByIdAndUpdate(id, data, { new: true });
  }

  async delete(id) {
    return this.model.findByIdAndDelete(id);
  }
}
