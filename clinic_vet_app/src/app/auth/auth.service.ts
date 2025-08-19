import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";
import { User } from "../users/dashboard/user.model";
import { Router } from "@angular/router";
import { HttpClient } from "@angular/common/http";

export interface LoginRequest {
    email: string;
    password: string;
}

export interface SignupRequest {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    accountType: 'petOwner' | 'veterinarian';

}


@Injectable({ providedIn: 'root' })
export class AuthService {
    private readonly API_URL = 'http://localhost:8000/api/v2';
    private currentUserSubject = new BehaviorSubject<User | null>(null);
    private tokenKey = 'vetcare_token';
    private userKey = 'vetcare_user';

    public currentUser$ = this.currentUserSubject.asObservable();

    constructor(
        private router: Router,
        private http: HttpClient
    ) {
        this.checkStoredAuth();

    }

    private checkStoredAuth() {
        const token = localStorage.getItem(this.tokenKey);
        const userStr = localStorage.getItem(this.userKey);

        try {
            if (userStr) {
                const user = JSON.parse(userStr);
                this.currentUserSubject.next(user);
            } else {
                this.logout();
            }
        } catch (error) {
            this.logout();
        }
    }



    logout(): void {
        localStorage.removeItem(this.tokenKey);
        localStorage.removeItem(this.userKey);
        this.currentUserSubject.next(null);
        this.router.navigate(['/login']);
    }

    isAuthenticated(): boolean {
        return this.currentUserSubject.value !== null;
    }

    getCurrentUser(): User | null {
        return this.currentUserSubject.value;
    }

    getToken(): string | null {
        return localStorage.getItem(this.tokenKey);
    }
}
