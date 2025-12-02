import config from "../config";
import axios, { AxiosInstance } from "axios";
import { SkinPortBaseProduct } from "../entities/Product";

export class SkinportClient {
    private apiClient: AxiosInstance;
    constructor() {
        this.apiClient = axios.create({
            baseURL: config.skinportApiBaseUrl, 
        });
    }

    async getItems(tradable: boolean = true): Promise<SkinPortBaseProduct[]> {
        try {
            const response = await this.apiClient.get('/items', {
                params: {
                    tradable,
                },
            });
            return response.data;
        } catch (error) {
            const errorMessage = error instanceof Error ? `Error fetching items from Skinport: ${error.message}` : 'Unknown error';
            console.error(errorMessage, error);
            throw new Error(errorMessage);
        }
    }

}

