export interface ApiResponse<T> {
    success: boolean;
    message: string;
    data?: T;
    error?: ErrorDetails;
    metadata?: any;
}

export interface ErrorDetails {
    code: string;
    message: string;
    details?: string[];
}