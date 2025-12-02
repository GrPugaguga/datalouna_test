import { SkinportClient } from "../clients/SkinportClient";
import redisClient from "../repositories/redis";
import { ResultResponseProduct } from "../entities/Product";

const CACHE_KEY = 'skinport_items';
const CACHE_EXPIRATION_SECONDS = 3600

export class SkinportService {
    private skinportClient: SkinportClient;
   
    constructor(){
        this.skinportClient = new SkinportClient()
    }

    async getItems(): Promise<ResultResponseProduct[]> {

        const cachedData = await redisClient.get(CACHE_KEY)

        if(cachedData) {
            return JSON.parse(cachedData) 
        }

        const [tradableItems, nonTradableItems] = await Promise.all([
            this.skinportClient.getItems(true),
            this.skinportClient.getItems(false)
        ])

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

        const result = Array.from(mergedItems.values()) as ResultResponseProduct[];

        await redisClient.set(CACHE_KEY, JSON.stringify(result), 'EX', CACHE_EXPIRATION_SECONDS);

        return result
    }

}
