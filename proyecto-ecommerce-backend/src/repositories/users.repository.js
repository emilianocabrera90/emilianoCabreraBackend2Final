import UserModel from '../dao/models/user.model.js';

export default class UsersRepository {
  constructor() {
    this.model = UserModel;
  }

  async getAll() {
    return this.model.find().lean();
  }

  async getById(id) {
    return this.model.findById(id).lean();
  }

  async getByEmail(email) {
    return this.model.findOne({ email }).lean();
  }

  async create(userData) {
    return this.model.create(userData);
  }

  async update(id, updateData) {
    return this.model.findByIdAndUpdate(id, updateData, { new: true });
  }

  async delete(id) {
    return this.model.findByIdAndDelete(id);
  }
}
