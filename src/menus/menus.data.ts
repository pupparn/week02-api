export type menu = {
    id: number;
    name: string;
    shop: string;
    category: string;
    maxPrice: number;
    spicyLevel: number;
}

//category =  ONLY HAS rice,noodle,drink,dessert
//price = 10-500
//spicyLevel = 0-5

export const menus: menu[] = [
    {
        id: 1,
        name: 'Pad Thai',
        shop: 'Thai Delight',
        category: 'noodle',
        maxPrice: 100,
        spicyLevel: 3
    },
    {
        id: 2,
        name: 'Fried Rice',
        shop: 'Thai Delight',
        category: 'rice',
        maxPrice: 80,
        spicyLevel: 2
    },
    {
        id: 3,
        name: 'Green Curry',
        shop: 'Thai Delight',
        category: 'rice',
        maxPrice: 120,
        spicyLevel: 4
    },
    {
        id: 4,
        name: 'Tom Yum Soup',
        shop: 'Thai Delight',
        category: 'soup',
        maxPrice: 90,
        spicyLevel: 5
    },
    {
        id: 5,
        name: 'Mango Sticky Rice',
        shop: 'Thai Delight',
        category: 'dessert',
        maxPrice: 70,
        spicyLevel: 0
    },
    {
        id: 6,
        name: 'Thai Iced Tea',
        shop: 'Inthanin',
        category: 'drink',
        maxPrice: 50,
        spicyLevel: 0
    },
    {
        id: 7,
        name: 'Som Tum',
        shop: 'Som Tum Shop',
        category: 'rice',
        maxPrice: 60,
        spicyLevel: 4
    },
    {
        id: 8,
        name: 'Massaman Curry',
        shop: 'Thai Delight',
        category: 'rice',
        maxPrice: 110,
        spicyLevel: 2
    },
    {
        id: 9,
        name: 'Pad See Ew',
        shop: 'Rod Tang',
        category: 'noodle',
        maxPrice: 90,
        spicyLevel: 3
    },
    {
        id: 10,
        name: 'Thai Spring Rolls',
        shop: 'Rod Tang',
        category: 'noodle',
        maxPrice: 70,
        spicyLevel: 1
    }
]
