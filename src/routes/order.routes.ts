import { Router, Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticateToken, requireAdmin, AuthRequest } from '../middleware/auth.middleware';

const router = Router();
const prisma = new PrismaClient();

// Create Order (Client)
router.post('/', authenticateToken, async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.user!.userId;
        const { items } = req.body; // Expecting [{ productId, quantity }]

        if (!items || items.length === 0) {
            return res.status(400).json({ message: 'No items in order' });
        }

        // Calculate total and verify products
        let totalAmount = 0;
        const orderItemsData = [];

        for (const item of items) {
            const product = await prisma.product.findUnique({ where: { id: item.productId } });
            if (!product) {
                return res.status(400).json({ message: `Product ${item.productId} not found` });
            }
            const unitPrice = Number(product.price);
            totalAmount += unitPrice * item.quantity;
            orderItemsData.push({
                productId: item.productId,
                quantity: item.quantity,
                unitPrice: unitPrice,
            });
        }

        const order = await prisma.order.create({
            data: {
                userId,
                totalAmount,
                status: 'PENDING',
                items: {
                    create: orderItemsData,
                },
            },
            include: { items: true },
        });

        res.status(201).json(order);
    } catch (error) {
        res.status(400).json({ message: 'Failed to create order', error });
    }
});

// Get Orders (Client sees theirs, Admin sees all)
router.get('/', authenticateToken, async (req: AuthRequest, res: Response) => {
    try {
        const { userId, role } = req.user!;

        const whereClause = role === 'ADMIN' ? {} : { userId };

        const orders = await prisma.order.findMany({
            where: whereClause,
            include: { items: { include: { product: true } }, user: true },
            orderBy: { createdAt: 'desc' },
        });

        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch orders', error });
    }
});

// Update Order Status (Admin only)
router.patch('/:id/status', authenticateToken, requireAdmin, async (req: Request, res: Response) => { // Note: Request type here as we don't need user info for logic, just auth
    try {
        const { id } = req.params;
        const { status } = req.body; // APPROVED, REJECTED

        if (!['APPROVED', 'REJECTED'].includes(status)) {
            return res.status(400).json({ message: 'Invalid status' });
        }

        const order = await prisma.order.update({
            where: { id },
            data: { status },
        });

        // TODO: Trigger Refund logic if REJECTED

        res.json(order);
    } catch (error) {
        res.status(400).json({ message: 'Failed to update order status', error });
    }
});

export default router;
