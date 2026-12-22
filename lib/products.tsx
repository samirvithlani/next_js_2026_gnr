export type Product = {
    id: number,
    name: string,
    price: number,
    category: "lapotp" | "phone" | "watch",
    description: string
}

export const products: Product[] = [
    {
        id: 1,
        name: "MacBook Air M3",
        price: 99999,
        category: "lapotp",
        description: "Apple MacBook Air with M3 chip, 13-inch Liquid Retina display, 8GB RAM and 256GB SSD."
    },
    {
        id: 2,
        name: "Dell XPS 15",
        price: 149999,
        category: "lapotp",
        description: "Premium laptop with Intel Core i7 processor, 16GB RAM, 512GB SSD and OLED display."
    },
    {
        id: 3,
        name: "HP Pavilion 15",
        price: 64999,
        category: "lapotp",
        description: "Powerful everyday laptop with Intel Core i5, 16GB RAM and 512GB SSD."
    },
    {
        id: 4,
        name: "Lenovo IdeaPad Slim 5",
        price: 72999,
        category: "lapotp",
        description: "Slim and lightweight laptop with AMD Ryzen 7 processor, 16GB RAM and 512GB SSD."
    },
    {
        id: 5,
        name: "iPhone 16",
        price: 79999,
        category: "phone",
        description: "Apple smartphone featuring an advanced camera system, A18 chip and Super Retina XDR display."
    },
    {
        id: 6,
        name: "Samsung Galaxy S25",
        price: 84999,
        category: "phone",
        description: "Flagship Android smartphone with AMOLED display, powerful processor and advanced cameras."
    },
    {
        id: 7,
        name: "OnePlus 13",
        price: 69999,
        category: "phone",
        description: "High-performance smartphone with Snapdragon processor, AMOLED display and fast charging."
    },
    {
        id: 8,
        name: "Apple Watch Series 10",
        price: 46999,
        category: "watch",
        description: "Smartwatch with health tracking, fitness monitoring, ECG and always-on Retina display."
    },
    {
        id: 9,
        name: "Samsung Galaxy Watch 7",
        price: 29999,
        category: "watch",
        description: "Smartwatch with advanced health tracking, sleep monitoring and fitness features."
    },
    {
        id: 10,
        name: "Noise ColorFit Pro 5",
        price: 4999,
        category: "watch",
        description: "Affordable smartwatch with AMOLED display, heart rate monitoring and multiple sports modes."
    }
];

export function getProductById(id:number){
    
    return products.find((pr)=>pr.id==id)
}