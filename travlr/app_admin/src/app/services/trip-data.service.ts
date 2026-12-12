
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

import { Trip } from '../models/trip';
import { User } from '../models/user';
import { AuthResponse } from '../models/auth-response';

@Injectable({
    providedIn: 'root'
})
export class TripDataService {

    private baseUrl = 'http://localhost:3000/api';
    private apiUrl = `${this.baseUrl}/trips`;

    constructor(private http: HttpClient) {}

    // GET - Retrieve all trips
    public getTrips(): Observable<Trip[]> {
        return this.http.get<Trip[]>(this.apiUrl);
    }

    // GET - Retrieve a specific trip
    public getTrip(code: string): Observable<Trip> {
        return this.http.get<Trip[]>(
            `${this.apiUrl}/${encodeURIComponent(code)}`
        ).pipe(
            map(trips => trips[0])
        );
    }

    // POST - Add a new trip
    public addTrip(trip: Trip): Observable<Trip> {
        return this.http.post<Trip>(
            this.apiUrl,
            trip
        );
    }

    // PUT - Update an existing trip
    public updateTrip(trip: Trip): Observable<Trip> {
        return this.http.put<Trip>(
            `${this.apiUrl}/${encodeURIComponent(trip.code)}`,
            trip
        );
    }

    // DELETE - Remove a trip
    public deleteTrip(code: string): Observable<void> {
        return this.http.delete<void>(
            `${this.apiUrl}/${encodeURIComponent(code)}`
        );
    }

    // Login an existing user
    public login(
        user: User,
        passwd: string
    ): Observable<AuthResponse> {
        return this.handleAuthAPICall('login', user, passwd);
    }

    // Register a new user
    public register(
        user: User,
        passwd: string
    ): Observable<AuthResponse> {
        return this.handleAuthAPICall('register', user, passwd);
    }

    // Shared authentication API method
    private handleAuthAPICall(
        endpoint: string,
        user: User,
        passwd: string
    ): Observable<AuthResponse> {

        const formData = {
            name: user.name,
            email: user.email,
            password: passwd
        };

        return this.http.post<AuthResponse>(
            `${this.baseUrl}/${endpoint}`,
            formData
        );
    }
}

