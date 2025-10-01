import CartsRepository from '../repositories/carts.repository.js';
import ProductsRepository from '../repositories/products.repository.js';
import TicketsRepository from '../repositories/tickets.repository.js';
import TicketDTO from '../dtos/ticket.dto.js';
import crypto from 'crypto';

const cartsRepo = new CartsRepository();
const productsRepo = new ProductsRepository();
const ticketsRepo = new TicketsRepository();

// 🛒 Agregar productos al carrito
export const addToCart = async (req, res) => {
  try {
    const userId = req.user._id;
    const { productId, quantity } = req.body;

    const product = await productsRepo.getById(productId);
    if (!product) return res.status(404).json({ message: 'Producto no encontrado' });

    if (product.stock < quantity) {
      return res.status(400).json({ message: 'No hay suficiente stock disponible' });
    }

    let cart = await cartsRepo.getByUserId(userId);
    if (!cart) {
      cart = await cartsRepo.create({ user: userId, products: [] });
    }

    // Verificar si el producto ya está en el carrito
    const existingItem = cart.products.find(
      item => item.product._id.toString() === productId
    );
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.products.push({ product, quantity });
    }

    await cartsRepo.update(cart._id, { products: cart.products });
    res.json({ message: 'Producto agregado al carrito', cart });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al agregar producto al carrito' });
  }
};

// 💳 Comprar carrito
export const purchaseCart = async (req, res) => {
  try {
    const userId = req.user._id;
    const cart = await cartsRepo.getByUserId(userId);

    if (!cart || cart.products.length === 0) {
      return res.status(400).json({ message: 'Carrito vacío' });
    }

    let totalAmount = 0;
    const outOfStock = [];

    // Verificar stock y calcular total
    for (const item of cart.products) {
      const product = await productsRepo.getById(item.product._id);
      if (!product) continue;

      if (product.stock < item.quantity) {
        outOfStock.push({ product: product.title, available: product.stock });
      } else {
        totalAmount += product.price * item.quantity;
      }
    }

    if (outOfStock.length > 0) {
      return res.status(400).json({
        message: 'Algunos productos no tienen stock suficiente',
        outOfStock
      });
    }

    // Generar ticket
    const ticketCode = crypto.randomBytes(6).toString('hex').toUpperCase();
    const ticket = await ticketsRepo.create({
      code: ticketCode,
      purchaser: userId,
      amount: totalAmount
    });

    // Actualizar stock y vaciar carrito
    for (const item of cart.products) {
      const product = await productsRepo.getById(item.product._id);
      await productsRepo.update(product._id, { stock: product.stock - item.quantity });
    }

    await cartsRepo.update(cart._id, { products: [] });

    res.json({ message: 'Compra realizada con éxito', ticket: new TicketDTO(ticket) });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al procesar la compra' });
  }
};
