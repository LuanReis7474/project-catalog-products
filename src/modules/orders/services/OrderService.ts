import { OrderRepository } from '../repositories/OrderRepository';
import { ProductService } from '../../products/services/ProductService';
import { CreateOrderDTO } from '../dtos/CreateOrderDTO';

export class OrderService {
    static async executeCheckout(orderData: CreateOrderDTO) {
        let orderTotal = 0;
        const processedItems = [];

        for (const item of orderData.items) {
            const product = await ProductService.getById(item.productId);
            if (!product) throw new Error(`Produto ${item.productId} não encontrado.`);

            orderTotal += product.price * item.quantity;
            processedItems.push({
                productId: product.id,
                productName: product.title,
                price: product.price,
                quantity: item.quantity
            });
        }

        return await OrderRepository.save({
            ...orderData,
            total: orderTotal,
            items: processedItems
        });
    }

    static async getAll() {
        return await OrderRepository.findAll();
    }

    static async getById(id: string) {
        return await OrderRepository.findById(id);
    }
}