import { User } from '../entities/User';
import { Product } from '../entities/Product';
import { Purchase } from '../entities/Purchase';
import { UserRepository } from '../repositories/UserRepository';
import { ProductRepository } from '../repositories/ProductRepository';
import { PurchaseRepository } from '../repositories/PurchaseRepository';

export class DataService {
    private userRepository: UserRepository;
    private productRepository: ProductRepository;
    private purchaseRepository: PurchaseRepository;

    constructor() {
        this.userRepository = new UserRepository();
        this.productRepository = new ProductRepository();
        this.purchaseRepository = new PurchaseRepository();
    }

    async getUsers(): Promise<User[]> {
        const users = await this.userRepository.getAll();
        return users || [];
    }

    async getProducts(): Promise<Product[]> {
        const products = await this.productRepository.getAll();
        return products || []; 
    }

    async getPurchases(): Promise<Purchase[]> {
        const purchases = await this.purchaseRepository.getAll();
        return purchases || [];
    }
}