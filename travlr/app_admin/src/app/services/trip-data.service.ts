import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Trip } from '../models/trip';

@Injectable({
  providedIn: 'root'
})
export class TripDataService {

  private apiUrl = 'http://localhost:3000/api/trips';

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
    return this.http.post<Trip>(this.apiUrl, trip);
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
}