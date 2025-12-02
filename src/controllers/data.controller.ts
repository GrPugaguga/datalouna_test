import { FastifyRequest, FastifyReply } from 'fastify';
import { DataService } from '../services/DataService';

export class DataController {
    private dataService: DataService;

    constructor() {
        this.dataService = new DataService();
    }

    public getUsers = async (request: FastifyRequest, reply: FastifyReply): Promise<void> => {
        try {
            const users = await this.dataService.getUsers();
            reply.code(200).send(users);
        } catch (error) {
            reply.code(500).send({ error: 'Failed to get users.' });
        }
    };

    public getProducts = async (request: FastifyRequest, reply: FastifyReply): Promise<void> => {
        try {
            const products = await this.dataService.getProducts();
            reply.code(200).send(products);
        } catch (error) {
            reply.code(500).send({ error: 'Failed to get products.' });
        }
    };

    public getPurchases = async (request: FastifyRequest, reply: FastifyReply): Promise<void> => {
        try {
            const purchases = await this.dataService.getPurchases();
            reply.code(200).send(purchases);
        } catch (error) {
            reply.code(500).send({ error: 'Failed to get purchases.' });
        }
    };
}
