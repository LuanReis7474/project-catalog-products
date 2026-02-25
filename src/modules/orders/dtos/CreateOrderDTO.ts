export interface OrderItemDTO {
    productId: number;
    quantity: number;
}

export interface CreateOrderDTO {
    nameCustomer: string;
    paymentMethod: string;
    street: string;
    number: string;
    neighborhood: string;
    city: string;
    items: OrderItemDTO[];
}