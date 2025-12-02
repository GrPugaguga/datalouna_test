import { FastifyRequest, FastifyReply } from 'fastify';
import { SkinportService } from '../services/SkinportService';

interface GetItemsQuery {
    page?: string;
    limit?: string;
}

export class SkinportController {
    private skinportService: SkinportService;

    constructor() {
        this.skinportService = new SkinportService();
    }

    public getItems = async (
        request: FastifyRequest<{ Querystring: GetItemsQuery }>,
        reply: FastifyReply
    ): Promise<void> => {
        try {
            const page = parseInt(request.query.page || '1', 10);
            const limit = parseInt(request.query.limit || '100', 10);

            const paginatedResult = await this.skinportService.getItems({ page, limit });
            
            reply.code(200).send(paginatedResult);

        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
            reply.code(500).send({ error: 'An internal server error occurred while fetching items.', details: errorMessage });
        }
    };
}
