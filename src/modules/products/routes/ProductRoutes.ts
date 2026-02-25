import { Router } from 'express';
import { ProductController } from '../controllers/ProductController';

const productRoutes = Router();

productRoutes.get('/', ProductController.listProducts);

productRoutes.get('/:id', ProductController.findProductById);

export { productRoutes };