import { Request, Response } from 'express';
import { ProductService } from '../services/ProductService';

export class ProductController {

    static async listProducts(req: Request, res: Response): Promise<Response> {
        const products = await ProductService.listAll();
        return res.status(200).json(products);
    }

    static async findProductById(req: Request, res: Response): Promise<Response> {
        const id = req.params.id as string;
        const productId = parseInt(id);

        if (isNaN(productId)) {
            return res.status(400).json({ error: 'O ID do produto deve ser um número válido.' });
        }

        const product = await ProductService.getById(productId);

        if (!product) {
            return res.status(404).json({ error: 'Produto não encontrado.' });
        }

        return res.status(200).json(product);
    }
}