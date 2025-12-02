export interface Purchase {
    id: number;
    user_id: number;
    product_id: number;
    quantity: number;
    total_amount: number;
    created_at: Date; 
}