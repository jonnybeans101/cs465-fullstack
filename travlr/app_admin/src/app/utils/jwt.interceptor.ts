
import { inject } from '@angular/core';
import { HttpInterceptorFn } from '@angular/common/http';
import { AuthenticationService } from '../services/authentication.service';

export const jwtInterceptor: HttpInterceptorFn = (request, next) => {

    const isProtectedRequest =
        request.url.startsWith('http://localhost:3000/api/trips') &&
        ['POST', 'PUT', 'DELETE'].includes(request.method);

    if (!isProtectedRequest) {
        return next(request);
    }

    const authenticationService = inject(AuthenticationService);

    if (authenticationService.isLoggedIn()) {

        const token = authenticationService.getToken();

        const authRequest = request.clone({
            setHeaders: {
                Authorization: `Bearer ${token}`
            }
        });

        return next(authRequest);
    }

    return next(request);
};
