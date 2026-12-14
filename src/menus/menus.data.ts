export type Menu = {
    id: number;
    name: string;
    sku: string;
    category: string;
    price: number;
    spicyLevel: number;
}

//category =  ONLY HAS rice,noodle,drink,dessert
//price = 10-500
//spicyLevel = 0-5

export const menus: Menu[] = [
    {
        id: 1,
        name: 'Pad Thai',
        sku: 'MENU-001',
        category: 'noodle',
        price: 100,
        spicyLevel: 3
    },
    {
        id: 2,
        name: 'Fried Rice',
        sku: 'MENU-002',
        category: 'rice',
        price: 80,
        spicyLevel: 2
    },
    {
        id: 3,
        name: 'Green Curry',
        sku: 'MENU-003',
        category: 'rice',
        price: 120,
        spicyLevel: 4
    },
    {
        id: 4,
        name: 'Tom Yum Soup',
        sku: 'MENU-004',
        category: 'soup',
        price: 90,
        spicyLevel: 5
    },
    {
        id: 5,
        name: 'Mango Sticky Rice',
        sku: 'MENU-005',
        category: 'dessert',
        price: 70,
        spicyLevel: 0
    },
    {
        id: 6,
        name: 'Thai Iced Tea',
        sku: 'MENU-006',
        category: 'drink',
        price: 50,
        spicyLevel: 0
    },
    {
        id: 7,
        name: 'Som Tum',
        sku: 'MENU-007',
        category: 'rice',
        price: 60,
        spicyLevel: 4
    },
    {
        id: 8,
        name: 'Massaman Curry',
        sku: 'MENU-008',
        category: 'rice',
        price: 110,
        spicyLevel: 2
    },
    {
        id: 9,
        name: 'Pad See Ew',
        sku: 'MENU-009',
        category: 'noodle',
        price: 90,
        spicyLevel: 3
    },
    {
        id: 10,
        name: 'Thai Spring Rolls',
        sku: 'MENU-010',
        category: 'noodle',
        price: 70,
        spicyLevel: 1
    }
]
