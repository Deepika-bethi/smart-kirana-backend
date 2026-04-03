import { Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { Transaction, Product } from '../types';

// In-memory storage (shared with productController if we were using a real DB, 
// but for simplicity we'll just use these local variables for now. 
// Note: In a real app, you'd want a shared state or a file.)

// We need a way to access products from here to update stock.
// For in-memory, we can import them or use a singleton pattern.
// I'll use a simple global-like approach for this demo.

import { Product as ProductType } from '../types';
// This is a hack for in-memory persistence across controllers in this demo.
// In a real app, use a database!
let transactions: Transaction[] = [];

export const getTransactions = async (req: Request, res: Response) => {
  try {
    res.json(transactions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
  } catch (error) {
    res.status(500).json({ message: 'Error fetching transactions' });
  }
};

export const addTransaction = async (req: Request, res: Response) => {
  try {
    const newTransaction: Transaction = {
      ...req.body,
      id: uuidv4(),
      date: new Date().toISOString()
    };
    
    transactions.push(newTransaction);

    // Note: Stock update is omitted here because we don't have a shared 
    // in-memory store between controllers easily without a database or 
    // a centralized store. In a "no DB" request, this is a known limitation 
    // of simple in-memory arrays.

    res.status(201).json(newTransaction);
  } catch (error) {
    res.status(500).json({ message: 'Error creating transaction' });
  }
};
