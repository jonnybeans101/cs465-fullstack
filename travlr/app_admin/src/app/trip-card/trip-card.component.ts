import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { Trip } from '../models/trip';
import { TripDataService } from '../services/trip-data.service';

@Component({
  selector: 'app-trip-card',
  standalone: false,
  templateUrl: './trip-card.component.html',
  styleUrl: './trip-card.component.css'
})
export class TripCard {

  @Input({ required: true }) trip!: Trip;
  @Output() tripDeleted = new EventEmitter<void>();

  private tripDataService = inject(TripDataService);

  public deleteTrip(): void {

    if (!confirm(`Are you sure you want to delete ${this.trip.name}?`)) {
      return;
    }

    this.tripDataService.deleteTrip(this.trip.code).subscribe({
      next: () => {
        this.tripDeleted.emit();
      },
      error: (error) => {
        console.error(error);
        alert('Unable to delete trip.');
      }
    });
  }
}