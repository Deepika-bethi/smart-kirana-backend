import { Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { Product } from '../types';

// In-memory product storage
let products: Product[] = [];

export const getProducts = async (req: Request, res: Response) => {
  try {
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching products' });
  }
};

export const addProduct = async (req: Request, res: Response) => {
  try {
    const newProduct: Product = {
      ...req.body,
      id: uuidv4(),
      salesCount: 0
    };
    products.push(newProduct);
    res.status(201).json(newProduct);
  } catch (error) {
    res.status(500).json({ message: 'Error adding product' });
  }
};

export const updateProduct = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const index = products.findIndex(p => p.id === id);
    if (index === -1) return res.status(404).json({ message: 'Product not found' });

    products[index] = { ...products[index], ...req.body };
    res.json(products[index]);
  } catch (error) {
    res.status(500).json({ message: 'Error updating product' });
  }
};

export const deleteProduct = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    products = products.filter(p => p.id !== id);
    res.json({ message: 'Product deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting product' });
  }
};
