import { Router, Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticateToken, requireAdmin } from '../middleware/auth.middleware';

const router = Router();
const prisma = new PrismaClient();

// Get all products (Public)
router.get('/', async (req: Request, res: Response) => {
    try {
        const products = await prisma.product.findMany({
            where: { isActive: true },
        });
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch products' });
    }
});

// Create product (Admin only)
router.post('/', authenticateToken, requireAdmin, async (req: Request, res: Response) => {
    try {
        const { name, description, price, minInvest } = req.body;
        const product = await prisma.product.create({
            data: {
                name,
                description,
                price,
                minInvest,
            },
        });
        res.status(201).json(product);
    } catch (error) {
        res.status(400).json({ message: 'Failed to create product', error });
    }
});

// Update product (Admin only)
router.put('/:id', authenticateToken, requireAdmin, async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { name, description, price, minInvest, isActive } = req.body;
        const product = await prisma.product.update({
            where: { id },
            data: { name, description, price, minInvest, isActive },
        });
        res.json(product);
    } catch (error) {
        res.status(400).json({ message: 'Failed to update product', error });
    }
});

// Delete product (Admin only - Soft delete)
router.delete('/:id', authenticateToken, requireAdmin, async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        await prisma.product.update({
            where: { id },
            data: { isActive: false },
        });
        res.json({ message: 'Product deactivated' });
    } catch (error) {
        res.status(400).json({ message: 'Failed to delete product', error });
    }
});

export default router;
