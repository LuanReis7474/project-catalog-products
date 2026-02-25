import { prisma } from '../../../infra/db/prismaClient';

export class OrderRepository {
    static async save(data: any) {
        return prisma.order.create({
            data: {
                ...data,
                items: { create: data.items }
            },
            include: { items: true }
        });
    }

    static async findAll() {
        return prisma.order.findMany({ include: { items: true } });
    }

    static async findById(id: string) {
        return prisma.order.findUnique({
            where: { id },
            include: { items: true }
        });
    }
}