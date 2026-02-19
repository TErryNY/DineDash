export interface Restaurant {
    id: string;
    name: string;
    location: string;
    rating: number;
    logo: string;
}

export interface MenuItem {
    id: string;
    name: string;
    description: string;
    price: number;
    image: string;
    category: string;
    rating: number;
    prepTime: string;
    tags: string[];
    restaurantId: string;
}

export const restaurants: Restaurant[] = [
    {
        id: "r1",
        name: "Marlin Restaurant",
        location: "Kabulonga, Lusaka",
        rating: 4.8,
        logo: "🐟",
    },
    {
        id: "r2",
        name: "Smokin' Joe's",
        location: "Woodlands, Lusaka",
        rating: 4.6,
        logo: "🔥",
    },
    {
        id: "r3",
        name: "Chit Chat Café",
        location: "Manda Hill, Lusaka",
        rating: 4.5,
        logo: "☕",
    },
    {
        id: "r4",
        name: "Rhapsody's",
        location: "Levy Junction, Lusaka",
        rating: 4.7,
        logo: "🎵",
    },
    {
        id: "r5",
        name: "Zambean Coffee",
        location: "East Park, Lusaka",
        rating: 4.4,
        logo: "🫘",
    },
];

export const menuItems: MenuItem[] = [
    {
        id: "1",
        name: "Nshima & Village Chicken",
        description: "Traditional nshima served with tender free-range village chicken in a rich tomato and onion relish. A true Zambian classic.",
        price: 120,
        image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?q=80&w=1000&auto=format&fit=crop",
        category: "Traditional",
        rating: 4.9,
        prepTime: "25-35 min",
        tags: ["popular"],
        restaurantId: "r1",
    },
    {
        id: "2",
        name: "Bream Fish & Chips",
        description: "Crispy battered Lake Kariba bream fillet with golden chips, coleslaw, and tangy tartar sauce.",
        price: 150,
        image: "https://images.unsplash.com/photo-1580217593608-61931ceaa226?q=80&w=1000&auto=format&fit=crop",
        category: "Seafood",
        rating: 4.8,
        prepTime: "20-25 min",
        tags: ["popular"],
        restaurantId: "r1",
    },
    {
        id: "3",
        name: "Beef Brisket Platter",
        description: "Slow-smoked beef brisket with braai sauce, served with sadza, grilled vegetables, and a corn cob.",
        price: 185,
        image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?q=80&w=1000&auto=format&fit=crop",
        category: "Grills",
        rating: 4.7,
        prepTime: "30-40 min",
        tags: ["popular", "premium"],
        restaurantId: "r2",
    },
    {
        id: "4",
        name: "Zambian Chikanda",
        description: "The famous African polony — a savory cake made from wild orchid tubers, peanuts, and chili. Truly unique.",
        price: 55,
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1000&auto=format&fit=crop",
        category: "Traditional",
        rating: 4.5,
        prepTime: "10-15 min",
        tags: ["vegetarian", "new"],
        restaurantId: "r3",
    },
    {
        id: "5",
        name: "Chicken & Mushroom Pie",
        description: "Flaky golden pastry filled with creamy chicken and mushroom in a herb-infused white sauce.",
        price: 95,
        image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?q=80&w=1000&auto=format&fit=crop",
        category: "Pies & Pastries",
        rating: 4.6,
        prepTime: "15-20 min",
        tags: [],
        restaurantId: "r3",
    },
    {
        id: "6",
        name: "Kapenta with Nshima",
        description: "Crispy dried kapenta (small sardines) sautéed with tomatoes, onions, and groundnut powder, served with nshima.",
        price: 85,
        image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=1000&auto=format&fit=crop",
        category: "Traditional",
        rating: 4.4,
        prepTime: "20-25 min",
        tags: ["healthy"],
        restaurantId: "r4",
    },
    {
        id: "7",
        name: "T-Bone Steak",
        description: "Premium 400g Zambian beef T-bone, flame-grilled to your preference, with pepper sauce and a side of mashed potatoes.",
        price: 220,
        image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?q=80&w=1000&auto=format&fit=crop",
        category: "Grills",
        rating: 4.9,
        prepTime: "25-35 min",
        tags: ["popular", "premium"],
        restaurantId: "r2",
    },
    {
        id: "8",
        name: "Full Zambian Breakfast",
        description: "Eggs any style, boerewors, baked beans, toast, grilled tomato, and fresh juice. The ultimate morning fuel.",
        price: 95,
        image: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?q=80&w=1000&auto=format&fit=crop",
        category: "Breakfast",
        rating: 4.7,
        prepTime: "15-20 min",
        tags: ["breakfast"],
        restaurantId: "r5",
    },
    {
        id: "9",
        name: "Ifisashi",
        description: "Hearty greens cooked in a creamy groundnut sauce — a beloved Zambian vegetable dish. Served with nshima.",
        price: 65,
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1000&auto=format&fit=crop",
        category: "Traditional",
        rating: 4.3,
        prepTime: "15-20 min",
        tags: ["vegetarian", "healthy"],
        restaurantId: "r4",
    },
    {
        id: "10",
        name: "Boerewors Roll",
        description: "Flame-grilled boerewors sausage in a fresh roll with caramelized onions, tomato relish, and mustard.",
        price: 75,
        image: "https://images.unsplash.com/photo-1612392062126-5cc76074df42?q=80&w=1000&auto=format&fit=crop",
        category: "Quick Bites",
        rating: 4.5,
        prepTime: "10-12 min",
        tags: ["quick"],
        restaurantId: "r2",
    },
    {
        id: "11",
        name: "Mango & Passion Smoothie",
        description: "Fresh Zambian mangoes blended with passion fruit, yoghurt, and a drizzle of honey. Refreshing and tropical.",
        price: 45,
        image: "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?q=80&w=1000&auto=format&fit=crop",
        category: "Drinks",
        rating: 4.6,
        prepTime: "5-8 min",
        tags: ["healthy", "quick"],
        restaurantId: "r5",
    },
    {
        id: "12",
        name: "Nshima & Beef Stew",
        description: "Slow-cooked Zambian beef stew with carrots, potatoes, and tomatoes, served with perfectly prepared nshima.",
        price: 110,
        image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=1000&auto=format&fit=crop",
        category: "Traditional",
        rating: 4.8,
        prepTime: "30-40 min",
        tags: ["popular"],
        restaurantId: "r4",
    },
];

export const categories = [
    "All",
    "Traditional",
    "Grills",
    "Seafood",
    "Quick Bites",
    "Pies & Pastries",
    "Breakfast",
    "Drinks",
];

export function getRestaurant(id: string): Restaurant | undefined {
    return restaurants.find((r) => r.id === id);
}
