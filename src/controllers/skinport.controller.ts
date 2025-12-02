import { FastifyRequest, FastifyReply } from 'fastify';
import { SkinportService } from '../services/SkinportService';

export class SkinportController {
    private skinportService: SkinportService;

    constructor() {
        this.skinportService = new SkinportService();
    }

    public getItems = async (
        request: FastifyRequest,
        reply: FastifyReply
    ): Promise<void> => {
        try {
            const items = await this.skinportService.getItems();
            reply.code(200).send(items);
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
            reply.code(500).send({ error: 'An internal server error occurred while fetching items.', details: errorMessage });
        }
    };
}
