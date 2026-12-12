
import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { Trip } from '../models/trip';
import { TripDataService } from '../services/trip-data.service';
import { AuthenticationService } from '../services/authentication.service';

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
    private authenticationService = inject(AuthenticationService);

    public isLoggedIn(): boolean {
        return this.authenticationService.isLoggedIn();
    }

    public deleteTrip(): void {

        if (!this.isLoggedIn()) {
            return;
        }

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
