import { SkinportClient } from "../clients/SkinportClient";
import redisClient from "../repositories/redis";
import { ResultResponseProduct } from "../entities/Product";

const CACHE_KEY = 'skinport_items';
const CACHE_EXPIRATION_SECONDS = 3600 * 1; 

export class SkinportService {
    private skinportClient: SkinportClient;

    constructor() {
        this.skinportClient = new SkinportClient();
    }

    async getItems(options: { page: number, limit: number }): Promise<{ totalItems: number, page: number, limit: number, items: ResultResponseProduct[] }> {
        const { page, limit } = options;
        
        let allItems: ResultResponseProduct[] = [];
        const cachedData = await redisClient.get(CACHE_KEY);

        if (cachedData) {
            allItems = JSON.parse(cachedData);
        } else {

            const [tradableItems, nonTradableItems] = await Promise.all([
                this.skinportClient.getItems(true),
                this.skinportClient.getItems(false)
            ]);

            const mergedItems = new Map<string, Partial<ResultResponseProduct>>();

            tradableItems.forEach(item => {
                const entry = mergedItems.get(item.market_hash_name) || { ...item };
                entry.min_tradable_price = item.min_price;
                mergedItems.set(item.market_hash_name, entry);
            });

            nonTradableItems.forEach(item => {
                const entry = mergedItems.get(item.market_hash_name) || { ...item };
                entry.min_nontradable_price = item.min_price;
                mergedItems.set(item.market_hash_name, entry);
            });
            
            allItems = Array.from(mergedItems.values()) as ResultResponseProduct[];
            
            await redisClient.set(CACHE_KEY, JSON.stringify(allItems), 'EX', CACHE_EXPIRATION_SECONDS);
        }

        const totalItems = allItems.length;
        const startIndex = (page - 1) * limit;
        const endIndex = page * limit;
        
        const paginatedItems = allItems.slice(startIndex, endIndex);

        return {
            totalItems: totalItems,
            page: page,
            limit: limit,
            items: paginatedItems
        };
    }
}
