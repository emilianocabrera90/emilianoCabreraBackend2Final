import UserModel from './models/user.model.js';
import ProductModel from './models/product.model.js';
import CartModel from './models/cart.model.js';
import TicketModel from './models/ticket.model.js';

export const getDao = (modelName) => {
  switch (modelName) {
    case 'user':
      return UserModel;
    case 'product':
      return ProductModel;
    case 'cart':
      return CartModel;
    case 'ticket':
      return TicketModel;
    default:
      throw new Error('Modelo no soportado en DAO factory');
  }
};
