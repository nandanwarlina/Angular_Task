import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root',
})
export class NotificationService {
  constructor(private snackBar: MatSnackBar) {}

  showNotification(message: string, type: 'success' | 'error' | 'info', duration: number = 3000) {
    this.snackBar.open(message, undefined, {
      duration: duration,
      verticalPosition: 'top',
      horizontalPosition: 'center',
      panelClass: [`notification-${type}`, `centered-snackbar`], 
    });
  }
}