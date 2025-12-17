import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { map, take } from 'rxjs/operators';
import { selectIsAuthenticated } from '../store/auth.selectors';

/**
 * Auth Guard - Protects routes that require authentication
 * Redirects to /login if user is not authenticated
 */
export const authGuard = () => {
  const store = inject(Store);
  const router = inject(Router);

  return store.select(selectIsAuthenticated).pipe(
    take(1),
    map((isAuthenticated) => {
      if (isAuthenticated) {
        return true;
      }
      console.warn('Auth Guard: User not authenticated, redirecting to login');
      router.navigate(['/login']);
      return false;
    })
  );
};

/**
 * No Auth Guard - Protects routes that should only be accessible when NOT authenticated
 * Redirects to /dashboard if user is already authenticated (e.g., login, register pages)
 */
export const noAuthGuard = () => {
  const store = inject(Store);
  const router = inject(Router);

  return store.select(selectIsAuthenticated).pipe(
    take(1),
    map((isAuthenticated) => {
      if (!isAuthenticated) {
        return true;
      }
      console.warn('No Auth Guard: User already authenticated, redirecting to dashboard');
      router.navigate(['/dashboard']);
      return false;
    })
  );
};

/**
 * Admin Guard - Protects routes that require admin role
 * Redirects to /dashboard if user is not an admin
 */
export const adminGuard = () => {
  const store = inject(Store);
  const router = inject(Router);

  return store.select(selectIsAuthenticated).pipe(
    take(1),
    map((isAuthenticated) => {
      if (!isAuthenticated) {
        console.warn('Admin Guard: User not authenticated, redirecting to login');
        router.navigate(['/login']);
        return false;
      }
      // TODO: Add admin role check when user role is available
      // const user = store.selectSignal(selectCurrentUser)();
      // if (user?.role === 'admin') return true;
      // router.navigate(['/dashboard']);
      // return false;
      return true;
    })
  );
};
