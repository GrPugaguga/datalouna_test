import sql from '../repositories/postgres'; 
import { User } from '../entities/User';
import { Product } from '../entities/Product';
import { Purchase } from '../entities/Purchase';

export class PurchaseService {
    async purchaseProduct(userId: number, productId: number, quantity: number): Promise<{ user: User, purchase: Purchase }> {
        try {
            const result = await sql.begin(async (tx) => {
                const [user] = await tx<User[]>`
                    SELECT id, email, nickname, balance FROM users WHERE id = ${userId} FOR UPDATE
                `;
                const [product] = await tx<Product[]>`
                    SELECT id, name, price, stock_quantity FROM products WHERE id = ${productId} FOR UPDATE
                `;

                if (!user) {
                    throw new Error('User not found.');
                }
                if (!product) {
                    throw new Error('Product not found.');
                }

                const userBalance = typeof user.balance === 'string' ? parseFloat(user.balance) : user.balance;
                const productPrice = typeof product.price === 'string' ? parseFloat(product.price) : product.price;

                if (product.stock_quantity < quantity) {
                    throw new Error('Not enough stock available.');
                }

                const totalPrice = productPrice * quantity;
                if (userBalance < totalPrice) {
                    throw new Error('Insufficient funds.');
                }

                const [updatedUser] = await tx<User[]>`
                    UPDATE users SET balance = balance - ${totalPrice} WHERE id = ${userId}
                    RETURNING *
                `;

                await tx`
                    UPDATE products SET stock_quantity = stock_quantity - ${quantity} WHERE id = ${productId}
                `;

                const [purchaseRecord] = await tx<Purchase[]>`
                    INSERT INTO purchases (user_id, product_id, quantity, total_amount)
                    VALUES (${userId}, ${productId}, ${quantity}, ${totalPrice})
                    RETURNING *
                `;

                if (!updatedUser || !purchaseRecord) {
                    throw new Error('Failed to complete purchase transaction.');
                }

                return { user: updatedUser, purchase: purchaseRecord };
            });
            return result;
        } catch (error) {
            const errorMessage = error instanceof Error ? `Purchase transaction failed ${error.message}` : 'Unknown error';
            console.error(errorMessage, error);
            throw new Error(errorMessage)
        }
    }
}
