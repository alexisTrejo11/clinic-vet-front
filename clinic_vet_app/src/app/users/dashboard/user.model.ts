export interface User {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    role: UserRole;
}

export enum UserRole {
    OWNER = 'Owner',
    VET = 'Veterinarian',
    RECEPTIONIST = 'Receptionist',
    ADMIN = 'Administrator'
}
