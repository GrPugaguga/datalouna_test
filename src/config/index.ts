import dotenv from 'dotenv';

dotenv.config();

interface Config {
    port: number;
    databaseUrl: string;
    redisUrl: string;
    skinportApiBaseUrl: string;
}

const config: Config = {
    port: parseInt(process.env.PORT || '3000', 10),
    databaseUrl: process.env.DATABASE_URL || 'postgresql://user:password@localhost:5432/datalouna',
    redisUrl: process.env.REDIS_URL || 'redis://localhost:6379',
    skinportApiBaseUrl: process.env.SKINPORT_API_BASE_URL || 'https://api.skinport.com/v1',
};

export default config;
