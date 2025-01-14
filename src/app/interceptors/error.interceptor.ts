import { Injectable } from '@angular/core';
import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
  HttpErrorResponse,
} from '@angular/common/http';
import { catchError, Observable, throwError } from 'rxjs';
import { ErrorHandlerService } from '../services/error-handler.service';

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
  constructor(private errorHandler: ErrorHandlerService) {}

  intercept(
    req: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    return next.handle(req).pipe(
      catchError((error: HttpErrorResponse) => {
				console.log('====================================');
				console.log("ERROR FROM SERVER", error);
				console.log('====================================');
        if (error.error?.message) {
          this.errorHandler.displayError(error.error.message);
        } else {
          this.errorHandler.displayError('An unexpected error occurred.');
        }
        return throwError(() => error);
      })
    );
  }
}
