import Fastify, { FastifyInstance } from 'fastify';
import fastifySwagger from '@fastify/swagger';
import fastifySwaggerUi from '@fastify/swagger-ui';
import config from './config';

import { PurchaseController } from './controllers/purchase.controller';
import { SkinportController } from './controllers/skinport.controller';
import { DataController } from './controllers/data.controller';

import { createPurchaseSchema, purchaseSchema } from './dto/purchase.dto';
import { getSkinportItemsSchema } from './dto/skinport.dto';
import { userSchema } from './dto/user.dto';
import { productSchema } from './dto/product.dto';

const server: FastifyInstance = Fastify({
    logger: true
});

async function registerPlugins() {
    await server.register(fastifySwagger, {
        swagger: {
            info: {
                title: 'Test Task API',
                description: 'API for the test task',
                version: '1.0.0'
            },
            tags: [
                { name: 'Purchase', description: 'Purchase related end-points' },
                { name: 'Skinport', description: 'Skinport data end-points' },
                { name: 'Data', description: 'Debugging end-points to view DB data' }
            ],
            externalDocs: {
                url: 'https://swagger.io',
                description: 'Find more info here'
            },
            consumes: ['application/json'],
            produces: ['application/json']
        }
    });

    await server.register(fastifySwaggerUi, {
        routePrefix: '/documentation',
    });
}

const purchaseController = new PurchaseController();
const skinportController = new SkinportController();
const dataController = new DataController();

function registerRoutes() {
    server.route({
        method: 'POST',
        url: '/purchase',
        schema: createPurchaseSchema,
        handler: purchaseController.purchaseProduct
    });

    server.route({
        method: 'GET',
        url: '/items',
        schema: getSkinportItemsSchema,
        handler: skinportController.getItems
    });

    server.route({
        method: 'GET',
        url: '/data/users',
        schema: {
            summary: 'Get all users',
            tags: ['Data'],
            response: { 200: { type: 'array', items: userSchema } }
        },
        handler: dataController.getUsers
    });
    server.route({
        method: 'GET',
        url: '/data/products',
        schema: {
            summary: 'Get all products',
            tags: ['Data'],
            response: { 200: { type: 'array', items: productSchema } }
        },
        handler: dataController.getProducts
    });
    server.route({
        method: 'GET',
        url: '/data/purchases',
        schema: {
            summary: 'Get all purchases',
            tags: ['Data'],
            response: { 200: { type: 'array', items: purchaseSchema } }
        },
        handler: dataController.getPurchases
    });
}

const start = async () => {
    try {
        await registerPlugins();
        registerRoutes();
        await server.listen({ port: config.port, host: '0.0.0.0' });
        server.log.info(`Server listening at http://localhost:${config.port}`);
        server.log.info(`Swagger documentation at http://localhost:${config.port}/documentation`);
    } catch (err) {
        server.log.error(err);
        process.exit(1);
    }
};

start();
