import { createAction, props } from '@ngrx/store';
import { Employee } from '../../service.service'

// Load Employees
export const loadEmployees = createAction('[Employee] Load Employees');
export const loadEmployeesSuccess = createAction(
  '[Employee] Load Employees Success',
  props<{ employees: Employee[] }>()
);
export const loadEmployeesFailure = createAction(
  '[Employee] Load Employees Failure',
  props<{ error: string }>()
);

// Add Employee
export const addEmployee = createAction(
  '[Employee] Add Employee',
  props<{ employee: Employee }>()
);
export const addEmployeeSuccess = createAction(
  '[Employee] Add Employee Success',
  props<{ employee: Employee }>()
);
export const addEmployeeFailure = createAction(
  '[Employee] Add Employee Failure',
  props<{ error: string }>()
);

// Update Employee
export const updateEmployee = createAction(
  '[Employee] Update Employee',
  props<{ id: number; employee: Employee }>()
);
export const updateEmployeeSuccess = createAction(
  '[Employee] Update Employee Success',
  props<{ employee: Employee }>()
);
export const updateEmployeeFailure = createAction(
  '[Employee] Update Employee Failure',
  props<{ error: string }>()
);

// Delete Employee
export const deleteEmployee = createAction(
  '[Employee] Delete Employee',
  props<{ id: number }>()
);
export const deleteEmployeeSuccess = createAction(
  '[Employee] Delete Employee Success',
  props<{ id: number }>()
);
export const deleteEmployeeFailure = createAction(
  '[Employee] Delete Employee Failure',
  props<{ error: string }>()
);

// Load Countries
export const loadCountries = createAction('[Employee] Load Countries');
export const loadCountriesSuccess = createAction(
  '[Employee] Load Countries Success',
  props<{ countries: string[] }>()
);
export const loadCountriesFailure = createAction(
  '[Employee] Load Countries Failure',
  props<{ error: string }>()
);
