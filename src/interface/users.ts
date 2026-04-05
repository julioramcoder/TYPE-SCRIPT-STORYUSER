import { type role } from "./products.js"


export interface user {
    id: number;
    fullname: string;
    email: string;
    isActive: boolean;
    role: role;
    addrees: string;
    createdAt: string;
    descrioption: string;
};

