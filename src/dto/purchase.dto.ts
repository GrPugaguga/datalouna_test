import { userSchema } from './user.dto';

export const purchaseSchema = {
    type: 'object',
    properties: {
        id: { type: 'number' },
        user_id: { type: 'number' },
        product_id: { type: 'number' },
        quantity: { type: 'integer' },
        total_amount: { type: 'number' },
        created_at: { type: 'string', format: 'date-time' }
    }
};

export const createPurchaseSchema = {
    summary: 'Create a new purchase',
    description: 'Attempts to purchase a product for a user.',
    tags: ['Purchase'],
    body: {
        type: 'object',
        required: ['userId', 'productId', 'quantity'],
        properties: {
            userId: { type: 'integer', description: 'ID of the user making the purchase' },
            productId: { type: 'integer', description: 'ID of the product to be purchased' },
            quantity: { type: 'integer', minimum: 1, description: 'Number of items to purchase' },
        },
    },
    response: {
        200: {
            description: 'Successful purchase',
            type: 'object',
            properties: {
                message: { type: 'string', example: 'Purchase successful!' },
                user: userSchema,
                purchase: purchaseSchema 
            }
        },
        400: {
            description: 'Bad Request - e.g., user not found, insufficient funds, etc.',
            type: 'object',
            properties: {
                error: { type: 'string' },
            }
        },
        500: {
            description: 'Internal Server Error',
            type: 'object',
            properties: {
                error: { type: 'string' },
            }
        }
    }
};
