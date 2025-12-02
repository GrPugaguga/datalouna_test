export interface BaseAPIProduct {
    market_hash_name: string;
    currency: string;
    quantity: number;
    created_at: number; 
    updated_at: number;
}

export interface Product {
    id: number;
    name: string;
    price: number;
    stock_quantity: number;
}

export interface SkinPortBaseProduct extends BaseAPIProduct {
    suggested_price: number;
    min_price: number;
    max_price: number;
    mean_price: number;
    median_price: number;
}

export interface ResultResponseProduct extends BaseAPIProduct {
    item_page: string;
    market_page: string;
    min_tradable_price: number;
    min_nontradable_price: number;
}


