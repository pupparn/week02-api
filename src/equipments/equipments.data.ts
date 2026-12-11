export type equipment = {
    id: number;
    name: string;
    category: string;
    status: string;
    pricePerDay: number;
    year: number;
};

//Available equipment data = camera, laptop, sensor and projector
//status = available, borrowed, repair
//year = 2550 - 2569

export const equipments: equipment[] = [
    {id: 1, name: 'Camera A', category: 'camera', status: 'available', pricePerDay: 100, year: 2560},
    {id: 2, name: 'Camera B', category: 'camera', status: 'borrowed', pricePerDay: 150, year: 2561},
    {id: 3, name: 'Laptop A', category: 'laptop', status: 'available', pricePerDay: 200, year: 2562},
    {id: 4, name: 'Laptop B', category: 'laptop', status: 'repair', pricePerDay: 0, year: 2563},
    {id: 5, name: 'Sensor A', category: 'sensor', status: 'available', pricePerDay: 300, year: 2564},
    {id: 6, name: 'Sensor B', category: 'sensor', status: 'borrowed', pricePerDay: 350, year: 2565},
    {id: 7, name: 'Projector A', category: 'projector', status: 'available', pricePerDay: 400, year: 2566},
    {id: 8, name: 'Projector B', category: 'projector', status: 'repair', pricePerDay: 0, year: 2567},
    {id: 9, name: 'Camera C', category: 'camera', status: 'available', pricePerDay: 500, year: 2568},
    {id: 10, name: 'Laptop C', category: 'laptop', status: 'borrowed', pricePerDay: 550, year: 2569},
];

