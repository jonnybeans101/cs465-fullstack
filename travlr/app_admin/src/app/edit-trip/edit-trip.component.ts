import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TripDataService } from '../services/trip-data.service';
import { Trip } from '../models/trip';

@Component({
  selector: 'app-edit-trip',
  standalone: false,
  templateUrl: './edit-trip.component.html',
  styleUrl: './edit-trip.component.css'
})
export class EditTrip implements OnInit {

  private formBuilder = inject(FormBuilder);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private tripDataService = inject(TripDataService);

  submitted = false;
  message = signal('');
  loaded = signal(false);
  tripCode = '';

  editForm = this.formBuilder.nonNullable.group({
    code: ['', Validators.required],
    name: ['', Validators.required],
    length: ['', Validators.required],
    start: ['', Validators.required],
    resort: ['', Validators.required],
    perPerson: ['', Validators.required],
    image: ['', Validators.required],
    description: ['', Validators.required]
  });

  ngOnInit(): void {
    this.tripCode = this.route.snapshot.paramMap.get('code') || '';

    this.tripDataService.getTrip(this.tripCode).subscribe({
      next: (trip) => {
        this.editForm.patchValue({
          code: trip.code,
          name: trip.name,
          length: trip.length,
          start: trip.start.substring(0, 10),
          resort: trip.resort,
          perPerson: trip.perPerson,
          image: trip.image,
          description: trip.description
        });

        this.loaded.set(true);
      },
      error: (error) => {
        console.error(error);
        this.message.set('Unable to retrieve trip.');
      }
    });
  }

  public onSubmit(): void {
    this.submitted = true;

    if (this.editForm.invalid || !this.loaded()) {
      return;
    }

    const trip: Trip = this.editForm.getRawValue();
    trip.code = this.tripCode;

    this.tripDataService.updateTrip(trip).subscribe({
      next: () => {
        this.router.navigate(['/']);
      },
      error: (error) => {
        console.error(error);
        this.message.set('Unable to update trip.');
      }
    });
  }
}