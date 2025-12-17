import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration } from '@angular/platform-browser';
import { provideState, provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { TaskEffects } from './tasks/store/tasks.effects';
import {
	HTTP_INTERCEPTORS,
  provideHttpClient,
  withFetch,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { taskReducer } from './tasks/store/tasks.reducer';
import { ProjectsEffects } from './projects/store/projects.effects';
import { projectReducer } from './projects/store/projects.reducer';
import {provideNativeDateAdapter} from '@angular/material/core';
import { ErrorInterceptor } from './interceptors/error.interceptor';
import { AuthInterceptor } from './interceptors/auth.interceptor';
import { dashboardFeature } from './dashboard/store/dashboard.reducer';
import { DashboardEffects } from './dashboard/store/dashboard.effects';
import { authReducer } from './auth/store/auth.reducer';
import { AuthEffects } from './auth/store/auth.effects';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(withInterceptorsFromDi(), withFetch()),
    provideClientHydration(),
    provideStore({ 
      tasks: taskReducer, 
      projects: projectReducer,
      auth: authReducer 
    }),
		provideState(dashboardFeature),
    provideEffects([TaskEffects, ProjectsEffects, DashboardEffects, AuthEffects]),
		provideNativeDateAdapter(),
		{
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true,
    },
		{
      provide: HTTP_INTERCEPTORS,
      useClass: ErrorInterceptor,
      multi: true,
    },
  ],
};
