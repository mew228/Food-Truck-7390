export interface Product {
    id: string;
    name: string;
    subName: string;
    price: string;
    description: string;
    folderPath: string;
    videoPath: string;
    themeColor: string;
    gradient: string;
    features: string[];
    stats: { label: string; val: string }[];
    section1: { title: string; subtitle: string };
    section2: { title: string; subtitle: string };
    section3: { title: string; subtitle: string };
    section4: { title: string; subtitle: string };
    detailsSection: { title: string; description: string; imageAlt: string };
    freshnessSection: { title: string; description: string };
    buyNowSection: {
        price: string;
        unit: string;
        processingParams: string[];
        deliveryPromise: string;
        returnPolicy: string;
    };
    isSecret?: boolean;
}

export const products: Product[] = [
    {
        id: "burger",
        name: "Smash Burger",
        subName: "Grilled to perfection.",
        price: "₹180",
        description: "Juicy patty - Fresh buns - Signature sauce",
        folderPath: "/images/burger",
        videoPath: "/videos/burger.mp4",
        themeColor: "#FF7043",
        gradient: "linear-gradient(135deg, #FF7043 0%, #E64A19 100%)",
        features: ["Flame Grilled", "Fresh Buns", "House Sauce"],
        stats: [
            { label: "Cheese", val: "100%" },
            { label: "Juiciness", val: "Max" },
            { label: "Freshness", val: "Daily" },
        ],
        section1: { title: "Smash Burger.", subtitle: "Grilled to perfection." },
        section2: {
            title: "Juicy beyond belief.",
            subtitle: "Premium ground beef smashed on a sizzling hot griddle.",
        },
        section3: {
            title: "Flavor that hits hard.",
            subtitle: "Melted cheese, toasted buns, and our secret signature sauce.",
        },
        section4: { title: "Street food elevated.", subtitle: "" },
        detailsSection: {
            title: "The Ultimate Burger",
            description:
                "Our smash burger is crafted using premium cuts of meat, smashed on a blazing hot grill to seal in flavor and crisp the edges. Every layer is balanced for texture, taste, and that perfect street-food bite.",
            imageAlt: "Burger Details",
        },
        freshnessSection: {
            title: "Hot Off The Grill",
            description:
                "Each burger is cooked fresh to order. No pre-made patties. No shortcuts. Just real ingredients, real heat, and real flavor delivered straight from grill to hand.",
        },
        buyNowSection: {
            price: "₹180",
            unit: "per burger",
            processingParams: ["Flame Grilled", "Fresh Made", "Served Hot"],
            deliveryPromise:
                "Prepared instantly and delivered piping hot in insulated packaging.",
            returnPolicy: "Not satisfied? We remake it fresh. No questions asked.",
        },
    },
    {
        id: "pizza",
        name: "Fire Oven Pizza",
        subName: "Crispy. Cheesy. Legendary.",
        price: "₹220",
        description: "Wood fired - Stretch dough - Premium toppings",
        folderPath: "/images/pizza",
        videoPath: "/videos/pizza.mp4",
        themeColor: "#FFCA28",
        gradient: "linear-gradient(135deg, #FFCA28 0%, #F57F17 100%)",
        features: ["Wood Fired", "Hand Stretched", "Premium Cheese"],
        stats: [
            { label: "Crust", val: "Stone Baked" },
            { label: "Cheese", val: "Extra Melt" },
            { label: "Heat", val: "450°C" },
        ],
        section1: { title: "Fire Oven Pizza.", subtitle: "Crispy. Cheesy. Legendary." },
        section2: {
            title: "Stone baked perfection.",
            subtitle: "Hand-stretched dough cooked in a blazing hot oven.",
        },
        section3: {
            title: "Cheese that stretches forever.",
            subtitle: "Premium mozzarella melted to golden perfection.",
        },
        section4: { title: "Authentic street pizzeria.", subtitle: "" },
        detailsSection: {
            title: "Wood Fired Flavor",
            description:
                "Our pizzas are baked in a fire oven reaching extreme temperatures, creating a crisp crust with smoky depth. Every topping is layered with precision for perfect bite balance.",
            imageAlt: "Pizza Details",
        },
        freshnessSection: {
            title: "Dough Made Daily",
            description:
                "We ferment our dough fresh every day for airy texture and rich flavor. Nothing frozen. Nothing rushed. Just real pizza craftsmanship.",
        },
        buyNowSection: {
            price: "₹220",
            unit: "per pizza",
            processingParams: ["Wood Fired", "Fresh Dough", "Hand Crafted"],
            deliveryPromise:
                "Delivered hot with thermal packaging to keep crust perfectly crisp.",
            returnPolicy: "If it's not perfect, we'll replace it instantly.",
        },
    },
    {
        id: "sandwich",
        name: "Loaded Sandwich",
        subName: "Stacked with flavor.",
        price: "₹150",
        description: "Grilled bread - Fresh fillings - Creamy spread",
        folderPath: "/images/sandwich",
        videoPath: "/videos/sandwich.mp4",
        themeColor: "#66BB6A",
        gradient: "linear-gradient(135deg, #66BB6A 0%, #2E7D32 100%)",
        features: ["Grilled Bread", "Fresh Veggies", "Creamy Spread"],
        stats: [
            { label: "Layers", val: "Triple" },
            { label: "Crunch", val: "High" },
            { label: "Freshness", val: "Farm Fresh" },
        ],
        section1: { title: "Loaded Sandwich.", subtitle: "Stacked with flavor." },
        section2: {
            title: "Layer after layer.",
            subtitle: "Fresh vegetables, premium fillings, perfectly toasted bread.",
        },
        section3: {
            title: "Crunch meets creaminess.",
            subtitle: "Golden grill texture with smooth signature spread.",
        },
        section4: { title: "Light yet satisfying.", subtitle: "" },
        detailsSection: {
            title: "Perfectly Layered",
            description:
                "Every sandwich is built in layers for balanced taste and texture. Crisp vegetables, savory fillings, and creamy sauces come together in every bite.",
            imageAlt: "Sandwich Details",
        },
        freshnessSection: {
            title: "Fresh Ingredients Only",
            description:
                "We source vegetables daily and grill each sandwich fresh. Nothing sits waiting. Everything is made when you order.",
        },
        buyNowSection: {
            price: "₹150",
            unit: "per sandwich",
            processingParams: ["Grilled Fresh", "Layered Build", "Served Hot"],
            deliveryPromise: "Packed fresh and delivered warm and ready to eat.",
            returnPolicy: "Freshness guaranteed or full replacement.",
        },
    },
    {
        id: "golden-burger",
        name: "Golden Truffle Burger",
        subName: "The Secret Menu.",
        price: "₹999",
        description: "Wagyu beef - Gold flakes - Black truffle",
        folderPath: "/images/burger",
        videoPath: "/videos/burger.mp4",
        themeColor: "#FFD700",
        gradient: "linear-gradient(135deg, #FFD700 0%, #B8860B 100%)",
        features: ["Wagyu Beef", "24K Gold Flakes", "Black Truffle"],
        stats: [
            { label: "Luxury", val: "100%" },
            { label: "Rarity", val: "Secret" },
            { label: "Taste", val: "God Tier" },
        ],
        section1: { title: "Golden Truffle.", subtitle: "A secret unlocked." },
        section2: {
            title: "Unmatched luxury.",
            subtitle: "Premium wagyu with shaved black truffle and edible gold.",
        },
        section3: {
            title: "A flavor explosion.",
            subtitle: "Rich, umami-packed truffle aioli with melting aged gruyere.",
        },
        section4: { title: "Exclusive access.", subtitle: "" },
        detailsSection: {
            title: "The Ultimate flex",
            description:
                "This secret menu item is reserved only for those who know. Pure indulgence crafted with the rarest ingredients available to man.",
            imageAlt: "Golden Burger Details",
        },
        freshnessSection: {
            title: "Hand-Crafted Rarity",
            description:
                "Each golden burger takes precision and time. Black truffles are shaved on demand, and gold leaf is applied carefully before serving.",
        },
        buyNowSection: {
            price: "₹999",
            unit: "per burger",
            processingParams: ["Secret Menu", "Gold Flakes", "Wagyu Beef"],
            deliveryPromise:
                "Delivered in an exclusive black luxury box.",
            returnPolicy: "You will love it.",
        },
        isSecret: true,
    },
];

