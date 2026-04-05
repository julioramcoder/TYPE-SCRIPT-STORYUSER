import type { product } from "../interface/products.js"


const product1: product = {
    sku: 22,
    name: "charger",
    brand: "asus",
    quantity: 4,
    description: "objet it can use for charge a coputer",
    price: 12000,
    isActive: true,
    category: "tech",
    imageURL: "./images/charger.jpg",
    created_at: "admin"
};

const product2: product = {
    sku: 23,
    name: "smartphone",
    brand: "apple",
    quantity: 8,
    description: "phone from apple with iOS",
    price: 85000,
    isActive: true,
    category: "tech",
    imageURL: "./images/phone.jpg",
    created_at: "user"
};

const product3: product = {
    sku: 24,
    name: "laptop",
    brand: "asus",
    quantity: 3,
    description: "powerful laptop for work",
    price: 150000,
    isActive: true,
    category: "tech",
    imageURL: "./images/laptop.jpg",
    created_at: "admin"
};

const product4: product = {
    sku: 25,
    name: "shampoo",
    brand: "ariel",
    quantity: 20,
    description: "daily hygiene shampoo",
    price: 13000,
    isActive: true,
    category: "toiletries",
    imageURL: "./images/shampoo.jpg",
    created_at: "user"
};

const product5: product = {
    sku: 26,
    name: "hand soap",
    brand: "binorpa",
    quantity: 18,
    description: "liquid soap for hands",
    price: 7000,
    isActive: true,
    category: "bathproducts",
    imageURL: "./images/soap.jpg",
    created_at: "admin"
};

const product6: product = {
    sku: 27,
    name: "detergent",
    brand: "ariel",
    quantity: 12,
    description: "laundry detergent",
    price: 32000,
    isActive: true,
    category: "toiletries",
    imageURL: "./images/detergent.jpg",
    created_at: "user"
};

const product7: product = {
    sku: 28,
    name: "tablet",
    brand: "sansung",
    quantity: 5,
    description: "Android tablet",
    price: 70000,
    isActive: true,
    category: "tech",
    imageURL: "./images/tablet.jpg",
    created_at: "admin"
};

const product8: product = {
    sku: 29,
    name: "pressure cooker",
    brand: "imusa",
    quantity: 10,
    description: "kitchen pressure cooker",
    price: 42000,
    isActive: true,
    category: "chicken",
    imageURL: "./images/cooker.jpg",
    created_at: "user"
};

const product9: product = {
    sku: 30,
    name: "chicken seasoning",
    brand: "imusa",
    quantity: 30,
    description: "spices for chicken",
    price: 15000,
    isActive: true,
    category: "chicken",
    imageURL: "./images/seasoning.jpg",
    created_at: "admin"
};

const product10: product = {
    sku: 31,
    name: "face cream",
    brand: "binorpa",
    quantity: 15,
    description: "moisturizing cream",
    price: 22000,
    isActive: true,
    category: "bathproducts",
    imageURL: "./images/cream.jpg",
    created_at: "user"
};

const product11: product = {
    sku: 32,
    name: "vibrator",
    brand: "toyota",
    quantity: 50,
    description: "vibration device for vehicles",
    price: 20000,
    isActive: true,
    category: "tech",
    imageURL: "./images/vibrator.jpg",
    created_at: "admin"
};

const product12: product = {
    sku: 33,
    name: "wireless mouse",
    brand: "apple",
    quantity: 20,
    description: "Bluetooth mouse",
    price: 18000,
    isActive: true,
    category: "tech",
    imageURL: "./images/mouse.jpg",
    created_at: "user"
};

const product13: product = {
    sku: 34,
    name: "kitchen towel",
    brand: "imusa",
    quantity: 25,
    description: "absorbent kitchen towel",
    price: 6000,
    isActive: true,
    category: "toiletries",
    imageURL: "./images/towel.jpg",
    created_at: "admin"
};

const product14: product = {
    sku: 35,
    name: "electric toothbrush",
    brand: "sansung",
    quantity: 9,
    description: "rechargeable electric toothbrush",
    price: 44000,
    isActive: true,
    category: "bathproducts",
    imageURL: "./images/toothbrush.jpg",
    created_at: "user"
};

const product15: product = {
    sku: 35,
    name: "phone",
    brand: "sansung",
    quantity: 9,
    description: "a objet to make calls",
    price: 45000,
    isActive: true,
    category: "tech",
    imageURL: "./images/phone.jpg",
    created_at: "admin"
}

export const stock : product [] = [product1, product2, product3, product4, product5, product6, product7, product8, product9, product10, product11, product12, product13, product14, product15]

