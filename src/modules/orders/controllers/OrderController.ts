import { Request, Response } from 'express';
import { OrderService } from '../services/OrderService';
import { CreateOrderDTO } from '../dtos/CreateOrderDTO';

export class OrderController {
    static async create(req: Request, res: Response) {
        const data = req.body as Partial<CreateOrderDTO>;
        
        if (!data.nameCustomer || typeof data.nameCustomer !== 'string' || data.nameCustomer.length > 50) {
            return res.status(400).json({ error: 'O nome do cliente é obrigatório e deve ter no máximo 50 caracteres.' });
        }

        if (!data.paymentMethod || typeof data.paymentMethod !== 'string' || data.paymentMethod.length > 20) {
            return res.status(400).json({ error: 'O método de pagamento é obrigatório e deve ter no máximo 20 caracteres.' });
        }

        if (!data.street || !data.number || !data.neighborhood || !data.city) {
            return res.status(400).json({ error: 'Todos os campos de endereço são obrigatórios.' });
        }

        if (!data.items || !Array.isArray(data.items) || data.items.length === 0) {
            return res.status(400).json({ error: 'O pedido precisa ter pelo menos um item.' });
        }

        const validatedData = data as CreateOrderDTO;


        const result = await OrderService.executeCheckout(validatedData);
        return res.status(201).json(result);
    }

    static async getAllOrders(req: Request, res: Response): Promise<Response> {
        const orders = await OrderService.getAll();

        return res.status(200).json(orders);
    }

    static async getOrderById(req: Request, res: Response): Promise<Response> {
        const id = req.params.id as string;

        const order = await OrderService.getById(id);

        if (!order) {
            return res.status(404).json({ error: 'Pedido não encontrado.' });
        }

        return res.status(200).json(order);
    }
}