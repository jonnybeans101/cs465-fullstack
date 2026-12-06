import { Component, inject, signal } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { TripDataService } from '../services/trip-data.service';
import { Trip } from '../models/trip';

@Component({
  selector: 'app-add-trip',
  standalone: false,
  templateUrl: './add-trip.component.html',
  styleUrl: './add-trip.component.css'
})
export class AddTrip {

  private formBuilder = inject(FormBuilder);
  private router = inject(Router);
  private tripDataService = inject(TripDataService);

  submitted = false;
  message = signal('');

  addForm = this.formBuilder.nonNullable.group({
    code: ['', Validators.required],
    name: ['', Validators.required],
    length: ['', Validators.required],
    start: ['', Validators.required],
    resort: ['', Validators.required],
    perPerson: ['', Validators.required],
    image: ['', Validators.required],
    description: ['', Validators.required]
  });

  public onSubmit(): void {
    this.submitted = true;

    if (this.addForm.invalid) {
      return;
    }

    const trip: Trip = this.addForm.getRawValue();

    this.tripDataService.addTrip(trip).subscribe({
      next: () => {
        this.router.navigate(['/']);
      },
      error: (error) => {
        console.error(error);
        this.message.set('Unable to add trip.');
      }
    });
  }
}