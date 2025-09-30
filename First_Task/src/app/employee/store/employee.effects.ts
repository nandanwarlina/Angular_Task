import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { ServiceService } from '../../service.service';
import * as EmployeeActions from './employee.actions';
import { catchError, map, mergeMap, of } from 'rxjs';

@Injectable()
export class EmployeeEffects {
  constructor(private actions$: Actions, private employeeService: ServiceService) {}

  loadEmployees$ = createEffect(() =>
    this.actions$.pipe(
      ofType(EmployeeActions.loadEmployees),
      mergeMap(() =>
        this.employeeService.getAllEmployees().pipe(
          map((employees) => EmployeeActions.loadEmployeesSuccess({ employees })),
          catchError((error) =>
            of(EmployeeActions.loadEmployeesFailure({ error: error.message }))
          )
        )
      )
    )
  );

  addEmployee$ = createEffect(() =>
    this.actions$.pipe(
      ofType(EmployeeActions.addEmployee),
      mergeMap(({ employee }) =>
        this.employeeService.addEmployee(employee).pipe(
          map((emp) => EmployeeActions.addEmployeeSuccess({ employee: emp })),
          catchError((error) =>
            of(EmployeeActions.addEmployeeFailure({ error: error.message }))
          )
        )
      )
    )
  );

  updateEmployee$ = createEffect(() =>
    this.actions$.pipe(
      ofType(EmployeeActions.updateEmployee),
      mergeMap(({ id, employee }) =>
        this.employeeService.updateEmployee(id, employee).pipe(
          map((emp) => EmployeeActions.updateEmployeeSuccess({ employee: emp })),
          catchError((error) =>
            of(EmployeeActions.updateEmployeeFailure({ error: error.message }))
          )
        )
      )
    )
  );

  deleteEmployee$ = createEffect(() =>
    this.actions$.pipe(
      ofType(EmployeeActions.deleteEmployee),
      mergeMap(({ id }) =>
        this.employeeService.deleteEmployee(id).pipe(
          map(() => EmployeeActions.deleteEmployeeSuccess({ id })),
          catchError((error) =>
            of(EmployeeActions.deleteEmployeeFailure({ error: error.message }))
          )
        )
      )

    
    )
  );

  loadCountries$ = createEffect(() =>
  this.actions$.pipe(
    ofType(EmployeeActions.loadCountries),
    mergeMap(() =>
      this.employeeService.getCountries().pipe(
        map((countries: any[]) => {
          console.log(' API Response:', countries);
          return EmployeeActions.loadCountriesSuccess({
            countries: countries.map(c => c.name?.common || c.countryName || c)
          });
        }),
        catchError((error) =>
          of(EmployeeActions.loadCountriesFailure({ error: error.message }))
        )
      )
    )
  )
);

}