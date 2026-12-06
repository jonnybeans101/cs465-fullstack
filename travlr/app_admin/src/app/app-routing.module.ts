import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { TripListing } from './trip-listing/trip-listing.component';
import { AddTrip } from './add-trip/add-trip.component';
import { EditTrip } from './edit-trip/edit-trip.component';

const routes: Routes = [
  { path: '', component: TripListing },
  { path: 'add-trip', component: AddTrip },
  { path: 'edit-trip/:code', component: EditTrip }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}