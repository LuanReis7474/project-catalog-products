import 'express-async-errors';
import express, { Application, Request, Response, NextFunction } from 'express';
import cors from 'cors';

import { productRoutes } from './modules/products/routes/ProductRoutes';
import { orderRoutes } from './modules/orders/routes/OrderRoutes';

const app: Application = express();

app.use(cors());
app.use(express.json());


app.use('/api/v1/products', productRoutes);
app.use('/api/v1/orders', orderRoutes);


app.use((_req: Request, res: Response) => {
    res.status(404).json({ error: 'Not Found' });
});


export { app };