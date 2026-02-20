const products = [
    {
        id: 1,
        name: "Royal Oudh",
        category: "Woody",
        price: 49.99,
        image: "assets/perfume_1.png",
        description: "A rich, woody fragrance with notes of agarwood and sandalwood. Perfect for evening wear.",
        rating: 4.8
    },
    {
        id: 2,
        name: "Rose  Noire",
        category: "Floral",
        price: 35.50,
        image: "assets/perfume_2.png",
        description: "An elegant blend of dark rose and amber. A timeless classic.",
        rating: 4.5
    },
    {
        id: 3,
        name: "Midnight Musk",
        category: "Musk",
        price: 42.00,
        image: "assets/perfume_3.png",
        description: "Deep, sensual musk with a hint of vanilla. Captivating and long-lasting.",
        rating: 4.7
    },
    {
        id: 4,
        name: "Jasmine Breeze",
        category: "Floral",
        price: 29.99,
        image: "assets/perfume_4.png",
        description: "Fresh jasmine petals with a touch of green tea. Light and refreshing.",
        rating: 4.6
    },
    {
        id: 5,
        name: "Amber Gold",
        category: "Oriental",
        price: 55.00,
        image: "assets/perfume_5.png",
        description: "Warm amber mixed with exotic spices. Luxurious and opulent.",
        rating: 4.9
    },
    {
        id: 6,
        name: "Saffron Spice",
        category: "Spicy",
        price: 60.00,
        image: "assets/perfume_6.jpg",
        description: "Exotic saffron blended with warm spices. A unique interaction of heat and sweet.",
        rating: 4.8
    },
    {
        id: 7,
        name: "Oceanic Mist",
        category: "Fresh",
        price: 32.00,
        image: "assets/perfume_7.jpg",
        description: "Targeted for those who love fresh, aquatic scents. Reminiscent of the sea breeze.",
        rating: 4.4
    },
    {
        id: 8,
        name: "Velvet Vanilla",
        category: "Sweet",
        price: 38.00,
        image: "assets/perfume_8.jpg",
        description: "Creamy vanilla with a hint of caramel. Sweet, comforting, and delicious.",
        rating: 4.7
    }
];

// In a real app, this might fetch from an API
function getProducts() {
    return products;
}
