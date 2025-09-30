import { bootstrapApplication } from '@angular/platform-browser';
import { importProvidersFrom } from '@angular/core';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientModule } from '@angular/common/http';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { employeeReducer } from './app/employee/store/employee.reducer';
import { EmployeeEffects } from './app/employee/store/employee.effects';


import { AppComponent } from './app/app.component';

bootstrapApplication(AppComponent, {
  providers: [
    importProvidersFrom(HttpClientModule),        
    importProvidersFrom(BrowserAnimationsModule),
    provideStore({ employee: employeeReducer }),
    provideEffects([EmployeeEffects])
  ]
}).catch(err => console.error(err));
