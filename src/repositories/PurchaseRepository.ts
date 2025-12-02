import sql from './postgres'; 
import { Purchase } from '../entities/Purchase';

export class PurchaseRepository {
    
    async getAll(): Promise<Purchase[] | undefined> { 
        const purchases = await sql<Purchase[]>`
            SELECT id, user_id, product_id, quantity, total_amount, created_at FROM purchases
        `;
        purchases.forEach(purchase => {
            if (typeof purchase.total_amount === 'string') {
                purchase.total_amount  = parseFloat(purchase.total_amount);
            }
            if (typeof purchase.created_at === 'string') {
                purchase.created_at = new Date(purchase.created_at);
            }
        });

        return purchases;
    }

    async findById(id: number): Promise<Purchase | undefined> {
        const [purchase] = await sql<Purchase[]>`
            SELECT id, user_id, product_id, quantity, total_amount, created_at FROM purchases WHERE id = ${id}
        `;
        if (purchase) {
            if (typeof purchase.total_amount === 'string') {
                purchase.total_amount  = parseFloat(purchase.total_amount);
            }
            if (typeof purchase.created_at === 'string') { 
                purchase.created_at = new Date(purchase.created_at);
            }
        }

        return purchase;
    }

    async create(
        user_id: number,
        product_id: number,
        quantity: number,
        total_amount: number
    ): Promise<Purchase | undefined> { 
        const [purchase] = await sql<Purchase[]>`
            INSERT INTO purchases (user_id, product_id, quantity, total_amount)
            VALUES (${user_id}, ${product_id}, ${quantity}, ${total_amount})
            RETURNING id, user_id, product_id, quantity, total_amount, created_at
        `;
        if (purchase) {
            if (typeof purchase.total_amount === 'string') {
                purchase.total_amount = parseFloat(purchase.total_amount);
            }
            if (typeof purchase.created_at === 'string') {
                purchase.created_at = new Date(purchase.created_at);
            }
        }

        return purchase;
    }
}
