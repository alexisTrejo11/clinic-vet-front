export interface Pet {
    id: number;
    name: string;
    species: string;
    breed: string;
    age: number;
    weight: number;
    ownerId: number;
    createdAt: Date;
    updatedAt: Date;
    imageUrl?: string;
}

export enum Species {
    Dog = 'Dog',
    CAT = 'Cat',
    FISH = 'Fish',
    HAMSTER = 'Hamster',
    BUNNY = 'Bunny',
    BIRD = 'Bird',
    REPTILE = 'Reptile',
    OTHER = 'Other'
}