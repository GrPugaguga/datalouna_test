export const productSchema = {
    type: 'object',
    properties: {
        id: { type: 'number' },
        name: { type: 'string' },
        price: { type: 'number' },
        stock_quantity: { type: 'integer' }
    }
};
