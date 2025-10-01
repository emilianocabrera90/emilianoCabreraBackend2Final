import CartModel from '../dao/models/cart.model.js';

export default class CartsRepository {
  constructor() {
    this.model = CartModel;
  }

  async getAll() {
    return this.model.find().populate('user').populate('products.product').lean();
  }

  async getById(id) {
    return this.model.findById(id).populate('user').populate('products.product').lean();
  }

  async getByUserId(userId) {
    return this.model.findOne({ user: userId }).populate('products.product').lean();
  }

  async create(cartData) {
    return this.model.create(cartData);
  }

  async update(id, updateData) {
    return this.model.findByIdAndUpdate(id, updateData, { new: true });
  }

  async delete(id) {
    return this.model.findByIdAndDelete(id);
  }

  async addProduct(cartId, productId, quantity = 1) {
    const cart = await this.model.findById(cartId);
    if (!cart) throw new Error('Carrito no encontrado');

    const existingProduct = cart.products.find(p => p.product.toString() === productId);
    if (existingProduct) {
      existingProduct.quantity += quantity;
    } else {
      cart.products.push({ product: productId, quantity });
    }

    return cart.save();
  }

  async removeProduct(cartId, productId) {
    const cart = await this.model.findById(cartId);
    if (!cart) throw new Error('Carrito no encontrado');

    cart.products = cart.products.filter(p => p.product.toString() !== productId);
    return cart.save();
  }
}
