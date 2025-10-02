export interface Product {
    id: number;
    name: string;
    sku: string | null;
    price: number | null;
    enabled: boolean;
    categories: number[];
    description?: string;
    imageUrl?: string;
    originalImageUrl?: string;
    createdAt?: string;
    updatedAt?: string;
};