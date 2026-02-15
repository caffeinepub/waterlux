import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ContactInfo {
    emailOrPhone: string;
    name: string;
    message: string;
}
export interface Product {
    id: bigint;
    name: string;
    description: string;
    category: string;
    price: number;
}
export interface Category {
    id: bigint;
    name: string;
}
export interface backendInterface {
    getCategories(): Promise<Array<Category>>;
    getProductById(id: bigint): Promise<Product>;
    getProducts(): Promise<Array<Product>>;
    initData(): Promise<void>;
    submitContactForm(contact: ContactInfo): Promise<boolean>;
}
