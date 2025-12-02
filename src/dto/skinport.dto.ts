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
    summary: 'Get processed Skinport items with pagination',
    description: 'Returns a paginated array of items from Skinport, processed to show minimum tradable and non-tradable prices. Results are cached.',
    tags: ['Skinport'],
    querystring: {
        type: 'object',
        properties: {
            page: { type: 'integer', default: 1, minimum: 1 },
            limit: { type: 'integer', default: 100, minimum: 1, maximum: 1000 }
        }
    },
    response: {
        200: {
            description: 'A paginated list of processed Skinport items.',
            type: 'object',
            properties: {
                totalItems: { type: 'integer' },
                page: { type: 'integer' },
                limit: { type: 'integer' },
                items: {
                    type: 'array',
                    items: skinportItemSchema
                }
            }
        }
    }
};
