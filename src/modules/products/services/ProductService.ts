
import { IExternalProduct } from '../interfaces/IExternalProduct';

export class ProductService {
    private static API_URL = 'https://fakestoreapi.com/products';

    static async listAll(): Promise<IExternalProduct[]> {
        const response = await fetch(this.API_URL);
        if (!response.ok) throw new Error('Falha ao buscar produtos na API externa');

        return await response.json() as IExternalProduct[];
    }

    static async getById(id: number): Promise<IExternalProduct | null> {
        const response = await fetch(`${this.API_URL}/${id}`);
        if (!response.ok) return null;

        return await response.json() as IExternalProduct;
    }
}