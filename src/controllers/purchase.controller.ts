import { FastifyRequest, FastifyReply } from 'fastify';
import { PurchaseService } from '../services/PurchaseService';

interface PurchaseRequestBody {
    userId: number;
    productId: number;
    quantity: number;
}

export class PurchaseController {
    private purchaseService: PurchaseService;

    constructor() {
        this.purchaseService = new PurchaseService();
    }

    public purchaseProduct = async (
        request: FastifyRequest<{ Body: PurchaseRequestBody }>,
        reply: FastifyReply
    ): Promise<void> => {
        try {
            const { userId, productId, quantity } = request.body;
            const result = await this.purchaseService.purchaseProduct(userId, productId, quantity);

            reply.code(200).send({
                message: 'Purchase successful!',
                user: result.user
            });

        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
            // We can check for specific error messages to return different status codes
            if (errorMessage.includes('not found') || errorMessage.includes('Not enough stock') || errorMessage.includes('Insufficient funds')) {
                reply.code(400).send({ error: errorMessage });
            } else {
                reply.code(500).send({ error: 'An internal server error occurred.' });
            }
        }
    };
}
