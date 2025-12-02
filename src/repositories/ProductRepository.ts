import sql from './postgres'; 
import { Product } from '../entities/Product'; 

export class ProductRepository {
    async getAll(): Promise<Product[] | undefined> { 
        const products = await sql<Product[]>`
            SELECT id, name, price, stock_quantity FROM products
        `;
        products.forEach(product => {
            if (typeof product.price === 'string') {
                product.price  = parseFloat(product.price);
            }
        });
        return products;
    }

    async findById(id: number): Promise<Product | undefined> { 
        const [product] = await sql<Product[]>`
            SELECT id, name, price, stock_quantity FROM products WHERE id = ${id}
        `;
        if (product && typeof product.price === 'string') {
            product.price = parseFloat(product.price);
        }
        return product;
    }

    async decreaseStock(id: number, quantity:number): Promise<Product | undefined> {
        const [product] = await sql<Product[]>`
            UPDATE products SET stock_quantity = stock_quantity - ${quantity} WHERE id = ${id}
            RETURNING id, name, price, stock_quantity
        `;
        if (product && typeof product.price === 'string') {
            product.price = parseFloat(product.price);
        }
        return product;
    }
}
