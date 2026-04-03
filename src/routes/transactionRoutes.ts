import express from 'express';
import { getTransactions, addTransaction } from '../controllers/transactionController';
import { authenticateToken } from '../middleware/authMiddleware';

const router = express.Router();

router.get('/', authenticateToken, getTransactions);
router.post('/', authenticateToken, addTransaction);

export default router;
