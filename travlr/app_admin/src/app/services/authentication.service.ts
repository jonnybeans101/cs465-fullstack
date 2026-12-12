
import { Inject, Injectable, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';

import { BROWSER_STORAGE } from '../storage';
import { User } from '../models/user';
import { AuthResponse } from '../models/auth-response';
import { TripDataService } from './trip-data.service';

@Injectable({
    providedIn: 'root'
})
export class AuthenticationService {

    private token = signal('');

    constructor(
        @Inject(BROWSER_STORAGE) private storage: Storage,
        private tripDataService: TripDataService
    ) {
        this.token.set(
            this.storage.getItem('travlr-token') || ''
        );
    }

    // Retrieve the stored JWT
    public getToken(): string {
        return this.token();
    }

    // Save the JWT
    public saveToken(token: string): void {
        this.storage.setItem('travlr-token', token);
        this.token.set(token);
    }

    // Remove the JWT when logging out
    public logout(): void {
        this.storage.removeItem('travlr-token');
        this.token.set('');
    }

    // Decode the JWT payload
    private decodeToken(token: string): any {
        const payload = token.split('.')[1]
            .replace(/-/g, '+')
            .replace(/_/g, '/');

        return JSON.parse(atob(payload));
    }

    // Check whether the user is logged in
    public isLoggedIn(): boolean {
        const token = this.getToken();

        if (!token) {
            return false;
        }

        try {
            const payload = this.decodeToken(token);
            return payload.exp > Date.now() / 1000;
        } catch {
            return false;
        }
    }

    // Retrieve the currently logged-in user
    public getCurrentUser(): User {
        if (!this.isLoggedIn()) {
            return new User();
        }

        const payload = this.decodeToken(this.getToken());

        return {
            email: payload.email,
            name: payload.name
        };
    }

    // Authenticate an existing user
    public login(
        user: User,
        passwd: string
    ): Observable<AuthResponse> {

        return this.tripDataService.login(user, passwd).pipe(
            tap(response => {
                if (response.token) {
                    this.saveToken(response.token);
                }
            })
        );
    }

    // Register a new user
    public register(
        user: User,
        passwd: string
    ): Observable<AuthResponse> {

        return this.tripDataService.register(user, passwd).pipe(
            tap(response => {
                if (response.token) {
                    this.saveToken(response.token);
                }
            })
        );
    }
}
