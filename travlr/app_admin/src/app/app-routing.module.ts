
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { TripListing } from './trip-listing/trip-listing.component';
import { AddTrip } from './add-trip/add-trip.component';
import { EditTrip } from './edit-trip/edit-trip.component';
import { Login } from './login/login.component';
import { authGuard } from './utils/auth.guard';

const routes: Routes = [
    {
        path: '',
        component: TripListing
    },
    {
        path: 'add-trip',
        component: AddTrip,
        canActivate: [authGuard]
    },
    {
        path: 'edit-trip/:code',
        component: EditTrip,
        canActivate: [authGuard]
    },
    {
        path: 'login',
        component: Login
    },
    {
        path: '**',
        redirectTo: ''
    }
];

@NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule]
})
export class AppRoutingModule {}
