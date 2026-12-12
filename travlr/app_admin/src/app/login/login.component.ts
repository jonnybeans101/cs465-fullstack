
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { AuthenticationService } from '../services/authentication.service';
import { User } from '../models/user';

@Component({
    selector: 'app-login',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './login.component.html',
    styleUrl: './login.component.css'
})
export class Login {

    public formError = '';
    public submitted = false;

    credentials = {
        name: '',
        email: '',
        password: ''
    };

    constructor(
        private router: Router,
        private authenticationService: AuthenticationService
    ) {}

    public onLoginSubmit(): void {
        this.formError = '';

        if (!this.credentials.email ||
            !this.credentials.password) {

            this.formError = 'Email and password are required.';
            return;
        }

        this.doLogin();
    }

    private doLogin(): void {
        this.submitted = true;

        const user: User = {
            name: this.credentials.name,
            email: this.credentials.email
        };

        this.authenticationService.login(
            user,
            this.credentials.password
        ).subscribe({
            next: () => {
                this.submitted = false;

                if (this.authenticationService.isLoggedIn()) {
                    this.router.navigate(['/']);
                } else {
                    this.formError = 'Unable to log in.';
                }
            },
            error: (err) => {
                this.submitted = false;

                this.formError =
                    err.error?.message ||
                    'Login failed. Please try again.';
            }
        });
    }
}
