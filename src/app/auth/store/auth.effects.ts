import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Router } from '@angular/router';
import { of, from } from 'rxjs';
import { map, catchError, exhaustMap, tap } from 'rxjs/operators';
import { AuthService } from '../auth.service';
import { SnackbarService } from '../../services/snackbar.service';
import * as AuthActions from './auth.actions';

@Injectable()
export class AuthEffects {
  private actions$ = inject(Actions);
  private authService = inject(AuthService);
  private router = inject(Router);
  private snackbar = inject(SnackbarService);

  constructor() {}

  autoLogin$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.autoLogin),
      map(() => {
        const token = this.authService.getToken();
        if (!token) {
          return { type: '[Auth] Auto Login No Token' }; // No-op
        }
        // If token exists, try to load profile to validate it
        return AuthActions.loadProfile();
      })
    )
  );

  register$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.register),
      exhaustMap(({ registerData }) =>
        this.authService.register(registerData).pipe(
          map((response) => {
            this.authService.setToken(response.data.accessToken);
            this.authService.setUser(response.data.user);
            return AuthActions.registerSuccess({
              authResponse: response.data,
            });
          }),
          catchError((error) => {
            const errorMessage = error.error?.message || 'Registration failed';
            this.snackbar.showError(errorMessage);
            return of(
              AuthActions.registerFailure({
                error: errorMessage,
              })
            );
          })
        )
      )
    )
  );

  registerSuccess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(AuthActions.registerSuccess),
        tap(() => {
          this.snackbar.showSuccess('Registration successful! Welcome.');
          this.router.navigate(['/dashboard']);
        })
      ),
    { dispatch: false }
  );

  login$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.login),
      exhaustMap(({ loginData }) =>
        this.authService.login(loginData).pipe(
          map((response) => {
            this.authService.setToken(response.data.accessToken);
            this.authService.setUser(response.data.user);
            return AuthActions.loginSuccess({
              authResponse: response.data,
            });
          }),
          catchError((error) => {
            const errorMessage = error.error?.message || 'Login failed';
            this.snackbar.showError(errorMessage);
            return of(
              AuthActions.loginFailure({
                error: errorMessage,
              })
            );
          })
        )
      )
    )
  );

  loginSuccess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(AuthActions.loginSuccess),
        tap(() => {
          this.router.navigate(['/dashboard']);
        })
      ),
    { dispatch: false }
  );

  loadProfile$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.loadProfile),
      exhaustMap(() =>
        this.authService.getProfile().pipe(
          map((response) =>
            AuthActions.loadProfileSuccess({ user: response.data })
          ),
          catchError((error) => {
            const errorMessage = error.error?.message || 'Failed to load profile';
            // No snackbar here, as this can happen in the background
            return of(
              AuthActions.loadProfileFailure({
                error: errorMessage,
              })
            );
          })
        )
      )
    )
  );

  updateProfile$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.updateProfile),
      exhaustMap(({ updateData }) =>
        this.authService.updateProfile(updateData).pipe(
          map((response) => {
            this.snackbar.showSuccess('Profile updated successfully!');
            this.authService.setUser(response.data);
            return AuthActions.updateProfileSuccess({ user: response.data });
          }),
          catchError((error) => {
            const errorMessage = error.error?.message || 'Failed to update profile';
            this.snackbar.showError(errorMessage);
            return of(
              AuthActions.updateProfileFailure({
                error: errorMessage,
              })
            );
          })
        )
      )
    )
  );

  changePassword$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.changePassword),
      exhaustMap(({ passwordData }) =>
        this.authService.changePassword(passwordData).pipe(
          map(() => {
            this.snackbar.showSuccess('Password changed successfully!');
            return AuthActions.changePasswordSuccess();
          }),
          catchError((error) => {
            const errorMessage = error.error?.message || 'Failed to change password';
            this.snackbar.showError(errorMessage);
            return of(
              AuthActions.changePasswordFailure({
                error: errorMessage,
              })
            );
          })
        )
      )
    )
  );

  logout$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.logout),
      exhaustMap(() =>
        this.authService.logout().pipe(
          map(() => {
            this.snackbar.showInfo('You have been logged out.');
            this.authService.removeToken();
            this.authService.removeUser();
            return AuthActions.logoutSuccess();
          }),
          catchError((error) => {
            // Even if logout API fails, clear local data
            this.authService.removeToken();
            this.authService.removeUser();
            return of(AuthActions.logoutSuccess());
          })
        )
      )
    )
  );

  logoutSuccess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(AuthActions.logoutSuccess, AuthActions.autoLogout),
        tap(() => {
          this.authService.removeToken();
          this.authService.removeUser();
          this.router.navigate(['/login']);
        })
      ),
    { dispatch: false }
  );
}
