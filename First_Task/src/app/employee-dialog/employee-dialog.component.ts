import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Store } from '@ngrx/store';
import { Employee } from '../service.service';

import { loadCountries } from '../employee/store/employee.actions';
import { 
  selectCountries, 
  selectLoadingCountries, 
  selectCountriesError 
} from '../employee/store/employee.selectors';

@Component({
  selector: 'app-employee-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatDialogModule,
    MatIconModule,
    MatSelectModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './employee-dialog.component.html',
  styleUrls: ['./employee-dialog.component.scss']
})
export class EmployeeDialogComponent implements OnInit {
  employeeForm!: FormGroup;

  // Observables from store
  countries$ = this.store.select(selectCountries);
  loadingCountries$ = this.store.select(selectLoadingCountries);
  countriesError$ = this.store.select(selectCountriesError);

  constructor(
    private fb: FormBuilder,
    private store: Store,
    public dialogRef: MatDialogRef<EmployeeDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Employee | null
  ) {}

  ngOnInit(): void {
    // Trigger country load on init
    this.store.dispatch(loadCountries());

    this.employeeForm = this.fb.group({
      name: [this.data?.name || '', [Validators.required, Validators.minLength(3)]],
      email: [this.data?.email || '', [Validators.required, Validators.email]],
      mobile: [this.data?.mobile || '', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      country: [this.data?.country || '', Validators.required],
      state: [this.data?.state || '', Validators.required],
      district: [this.data?.district || '', Validators.required],
    });
  }

  save() {
    if (this.employeeForm.invalid) {
      this.employeeForm.markAllAsTouched();
      return;
    }
    this.dialogRef.close(this.employeeForm.value);
  }

  close() {
    this.dialogRef.close();
  }
}
