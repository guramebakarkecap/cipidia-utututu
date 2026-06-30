export type Product = {
    id: string;
    name: string;
    price: number;
    stock: number;
    description: string;
};

export const dummyProducts: Product[] = [
    {
        id: "laptop",
        name: "Laptop",
        price: 1000,
        stock: 10,
        description: "A reliable laptop for work and study.",
    },
    {
        id: "mouse",
        name: "Mouse",
        price: 50,
        stock: 20,
        description: "Wireless mouse with long battery life.",
    },
    {
        id: "keyboard",
        name: "Keyboard",
        price: 80,
        stock: 15,
        description: "Mechanical keyboard with backlight.",
    },
    {
        id: "monitor",
        name: "Monitor",
        price: 300,
        stock: 17,
        description: "27-inch monitor with crisp resolution.",
    },
];