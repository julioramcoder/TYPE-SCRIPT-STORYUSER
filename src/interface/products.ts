export type role = "admin" | "user";
export type category = "chicken" | "toiletries" | "bathproducts" | "tech"
export type created_at ="admin" | "user"
export type brand = "imusa" | "binorpa" | "ariel"| "asus" | "toyota" | "apple" | "sansung"


export interface product {
    sku: number;
    name: string;
    brand: brand;
    quantity: number;
    description: string; 
    price: number;
    isActive: boolean ;
    category: category ;
    imageURL: string ;
    created_at: created_at;
};
