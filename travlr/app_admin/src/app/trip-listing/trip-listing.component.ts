import { Component, OnInit, signal } from '@angular/core';
import { Trip } from '../models/trip';
import { TripDataService } from '../services/trip-data.service';

@Component({
  selector: 'app-trip-listing',
  standalone: false,
  templateUrl: './trip-listing.component.html',
  styleUrl: './trip-listing.component.css'
})
export class TripListing implements OnInit {

  trips = signal<Trip[]>([]);
  message = signal('');

  constructor(private tripDataService: TripDataService) {}

  ngOnInit(): void {
    this.getTrips();
  }

  public getTrips(): void {
    this.tripDataService.getTrips().subscribe({
      next: (data) => {
        this.trips.set(data);
        this.message.set('');
      },
      error: (error) => {
        console.error(error);
        this.message.set('Unable to retrieve trips.');
      }
    });
  }
}