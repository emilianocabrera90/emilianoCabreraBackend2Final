import ProductsRepository from '../repositories/products.repository.js';
import ProductDTO from '../dtos/product.dto.js';

const productsRepo = new ProductsRepository();

// Listar productos (cualquiera)
export const getProducts = async (req, res) => {
  const products = await productsRepo.getAll();
  const productsDto = products.map(p => new ProductDTO(p));
  res.json(productsDto);
};

// Crear producto (solo admin)
export const createProduct = async (req, res) => {
  try {
    const { title, description, price, stock, category } = req.body;
    const product = await productsRepo.create({ title, description, price, stock, category });
    res.status(201).json(new ProductDTO(product));
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al crear el producto' });
  }
};

// Actualizar producto (solo admin)
export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    const updatedProduct = await productsRepo.update(id, updateData);
    res.json(new ProductDTO(updatedProduct));
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al actualizar el producto' });
  }
};

// Eliminar producto (solo admin)
export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    await productsRepo.delete(id);
    res.json({ message: 'Producto eliminado' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al eliminar el producto' });
  }
};

