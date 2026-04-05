import type { user } from "../interface/users.js"  

export const users: user[] = [
    {
        id: 1,
        fullname: "Juan Perez",
        email: "juan.perez@example.com",
        isActive: true,
        role: "admin",
        addrees: "Calle 123",
        createdAt: "2026-04-03",
        descrioption: "administrador"
    },
    {
        id: 2,
        fullname: "María Gómez",
        email: "maria.gomez@example.com",
        isActive: true,
        role: "user",
        addrees: "Avenida 45",
        createdAt: "2026-04-03",
        descrioption: "cliente"
    },
    {
        id: 3,
        fullname: "Carlos Rojas",
        email: "carlos.rojas@example.com",
        isActive: false,
        role: "user",
        addrees: "Carrera 10",
        createdAt: "2026-04-03",
        descrioption: "cliente"
    },
    {
        id: 4,
        fullname: "Ana Sánchez",
        email: "ana.sanchez@example.com",
        isActive: true,
        role: "admin",
        addrees: "Diagonal 7",
        createdAt: "2026-04-03",
        descrioption: "administrador"
    },
    {
        id: 5,
        fullname: "Luis Martínez",
        email: "luis.martinez@example.com",
        isActive: true,
        role: "user",
        addrees: "Plaza 21",
        createdAt: "2026-04-03",
        descrioption: "cliente"
    }
];