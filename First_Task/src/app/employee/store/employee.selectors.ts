import { createFeatureSelector, createSelector } from '@ngrx/store';
import { EmployeeState } from './employee.reducer';

// 1. Feature selector
export const selectEmployeeState = createFeatureSelector<EmployeeState>('employee');

// 2. Employees data
export const selectAllEmployees = createSelector(
  selectEmployeeState,
  (state) => state.employees
);

// 3. Countries data
export const selectCountries = createSelector(
  selectEmployeeState,
  (state) => state.countries
);

// 4. Loading states
export const selectLoadingEmployees = createSelector(
  selectEmployeeState,
  (state) => state.loadingEmployees
);

export const selectLoadingCountries = createSelector(
  selectEmployeeState,
  (state) => state.loadingCountries
);

export const selectAddingEmployee = createSelector(
  selectEmployeeState,
  (state) => state.addingEmployee
);

export const selectUpdatingEmployee = createSelector(
  selectEmployeeState,
  (state) => state.updatingEmployee
);

export const selectDeletingEmployee = createSelector(
  selectEmployeeState,
  (state) => state.deletingEmployee
);

// 5. Error states
export const selectEmployeesError = createSelector(
  selectEmployeeState,
  (state) => state.errorEmployees
);

export const selectCountriesError = createSelector(
  selectEmployeeState,
  (state) => state.errorCountries
);

export const selectAddError = createSelector(
  selectEmployeeState,
  (state) => state.errorAdd
);

export const selectUpdateError = createSelector(
  selectEmployeeState,
  (state) => state.errorUpdate
);

export const selectDeleteError = createSelector(
  selectEmployeeState,
  (state) => state.errorDelete
);

// 6. Combine all errors (for a global error handler)
export const selectAllErrors = createSelector(
  selectEmployeeState,
  (state) => ({
    employees: state.errorEmployees,
    countries: state.errorCountries,
    add: state.errorAdd,
    update: state.errorUpdate,
    delete: state.errorDelete,
  })
);
