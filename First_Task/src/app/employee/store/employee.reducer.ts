import { createReducer, on } from '@ngrx/store';
import { Employee } from '../../service.service';
import * as EmployeeActions from './employee.actions';

export interface EmployeeState {
  employees: Employee[];
  countries: string[];
  
  loadingEmployees: boolean;
  loadingCountries: boolean;
  addingEmployee: boolean;
  updatingEmployee: boolean;
  deletingEmployee: boolean;

  errorEmployees: string | null;
  errorCountries: string | null;
  errorAdd: string | null;
  errorUpdate: string | null;
  errorDelete: string | null;
}

export const initialState: EmployeeState = {
  employees: [],
  countries: [],
  
  loadingEmployees: false,
  loadingCountries: false,
  addingEmployee: false,
  updatingEmployee: false,
  deletingEmployee: false,

  errorEmployees: null,
  errorCountries: null,
  errorAdd: null,
  errorUpdate: null,
  errorDelete: null,
};


export const employeeReducer = createReducer(
  initialState,

  // Load Employees
  on(EmployeeActions.loadEmployees, (state) => ({
    ...state,
    loadingEmployees: true,
    errorEmployees: null
  })),
  on(EmployeeActions.loadEmployeesSuccess, (state, { employees }) => ({
    ...state,
    loadingEmployees: false,
    employees
  })),
  on(EmployeeActions.loadEmployeesFailure, (state, { error }) => ({
    ...state,
    loadingEmployees: false,
    errorEmployees: error
  })),

  // Load Countries
  on(EmployeeActions.loadCountries, (state) => ({
    ...state,
    loadingCountries: true,
    errorCountries: null
  })),
  on(EmployeeActions.loadCountriesSuccess, (state, { countries }) => ({
    ...state,
    loadingCountries: false,
    countries
  })),
  on(EmployeeActions.loadCountriesFailure, (state, { error }) => ({
    ...state,
    loadingCountries: false,
    errorCountries: error
  })),

  // Add Employee
  on(EmployeeActions.addEmployee, (state) => ({
    ...state,
    addingEmployee: true,
    errorAdd: null
  })),
  on(EmployeeActions.addEmployeeSuccess, (state, { employee }) => ({
    ...state,
    addingEmployee: false,
    employees: [...state.employees, employee]
  })),
  on(EmployeeActions.addEmployeeFailure, (state, { error }) => ({
    ...state,
    addingEmployee: false,
    errorAdd: error
  })),

  // Update Employee
  on(EmployeeActions.updateEmployee, (state) => ({
    ...state,
    updatingEmployee: true,
    errorUpdate: null
  })),
  on(EmployeeActions.updateEmployeeSuccess, (state, { employee }) => ({
    ...state,
    updatingEmployee: false,
    employees: state.employees.map((e) =>
      e.id === employee.id ? employee : e
    ),
  })),
  on(EmployeeActions.updateEmployeeFailure, (state, { error }) => ({
    ...state,
    updatingEmployee: false,
    errorUpdate: error
  })),

  // Delete Employee
  on(EmployeeActions.deleteEmployee, (state) => ({
    ...state,
    deletingEmployee: true,
    errorDelete: null
  })),
  on(EmployeeActions.deleteEmployeeSuccess, (state, { id }) => ({
    ...state,
    deletingEmployee: false,
    employees: state.employees.filter((e) => e.id !== id),
  })),
  on(EmployeeActions.deleteEmployeeFailure, (state, { error }) => ({
    ...state,
    deletingEmployee: false,
    errorDelete: error
  })),
);
