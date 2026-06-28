import img1 from "../assets/products/img1.png";
import img2 from "../assets/products/img2.png";
import img3 from "../assets/products/img3.png";

export interface Product {
    id: number;
    name: string;
    price: number;
    category: 'Rare' | 'common';
    image: string;
    isNew?: boolean;
    rating: number;
    reviewsCount: number;
}

export const productsData: Product[] = [
    {
        id: 1,
        name: "Product 1",
        price: 199.99,
        category: "Rare",
        image: img1,
        isNew: true,
        rating: 4.5,
        reviewsCount: 120
    },
    {
        id: 2,
        name: "Product 2",
        price: 120.50,
        category: "common",
        image: img2,
        rating: 4.0,
        isNew: true,
        reviewsCount: 85
    },
    {
        id: 3,
        name: "Product 3",
        price: 89.00,
        category: "common",
        image: img3,
        rating: 4.5,
        reviewsCount: 200
    },
    {
        id: 4,
        name: "Product 4",
        price: 350.00,
        category: "Rare",
        image: "/products/img4",
        isNew: true,
        rating: 5.0,
        reviewsCount: 500
    }
];