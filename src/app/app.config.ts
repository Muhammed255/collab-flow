import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration } from '@angular/platform-browser';
import { provideState, provideStore } from '@ngrx/store';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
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
import { dashboardFeature } from './dashboard/store/dashboard.reducer';
import { DashboardEffects } from './dashboard/store/dashboard.effects';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(withInterceptorsFromDi(), withFetch()),
    provideClientHydration(),
    provideStore({ tasks: taskReducer, projects: projectReducer }),
		provideState(dashboardFeature),
    provideAnimationsAsync(),
    provideEffects([TaskEffects, ProjectsEffects, DashboardEffects]),
		provideNativeDateAdapter(),
		{
      provide: HTTP_INTERCEPTORS,
      useClass: ErrorInterceptor,
      multi: true,
    },
  ],
};
