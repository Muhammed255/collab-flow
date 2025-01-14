import { Injectable } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ErrorDialogComponent } from '../shared/error-dialog/error-dialog.component';

@Injectable({
  providedIn: 'root',
})
export class ErrorHandlerService {
  constructor(private dialog: MatDialog) {}

  displayError(message: string): void {
    this.dialog.open(ErrorDialogComponent, {
      data: { message },
      width: '400px',
      disableClose: true, // Prevent closing without clicking the button
    });
  }
}
