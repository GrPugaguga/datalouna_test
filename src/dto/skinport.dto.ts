export const skinportItemSchema = {
    type: 'object',
    properties: {
        market_hash_name: { type: 'string' },
        currency: { type: 'string' },
        quantity: { type: 'number' },
        created_at: { type: 'number' },
        updated_at: { type: 'number' },
        item_page: { type: 'string' },
        market_page: { type: 'string' },
        min_tradable_price: { type: 'number', nullable: true },
        min_nontradable_price: { type: 'number', nullable: true }
    }
};

export const getSkinportItemsSchema = {
    summary: 'Get processed Skinport items',
    description: 'Returns an array of items from Skinport, processed to show minimum tradable and non-tradable prices. Results are cached.',
    tags: ['Skinport'],
    response: {
        200: {
            description: 'A list of processed Skinport items.',
            type: 'array',
            items: skinportItemSchema
        }
    }
}
