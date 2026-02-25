import { Router } from 'express';
import { OrderController } from '../controllers/OrderController';

const orderRoutes = Router();

orderRoutes.get('/', OrderController.getAllOrders);

orderRoutes.get('/:id', OrderController.getOrderById);

orderRoutes.post('/', OrderController.create);

export { orderRoutes };