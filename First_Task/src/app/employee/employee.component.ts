import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule } from '@angular/forms';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Employee } from '../service.service';
import { EmployeeDialogComponent } from '../employee-dialog/employee-dialog.component';
import { DeleteConfirmationComponent } from '../Confirmation/delete-confirmation/delete-confirmation.component';
import { Store } from '@ngrx/store';
import * as EmployeeActions from './store/employee.actions';
import { selectAllEmployees } from './store/employee.selectors';

@Component({
  selector: 'app-employee',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatDialogModule,
    MatButtonModule,
    MatTooltipModule
  ],
  templateUrl: './employee.component.html',
  styleUrls: ['./employee.component.scss']
})
export class EmployeeComponent implements OnInit {
  displayedColumns: string[] = ['id', 'name', 'email', 'mobile', 'country', 'actions'];
  dataSource = new MatTableDataSource<Employee>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private store: Store,  private dialog: MatDialog) {}

ngOnInit() {
  this.store.dispatch(EmployeeActions.loadEmployees());

  this.store.select(selectAllEmployees).subscribe((data) => {
    this.dataSource.data = data;
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  });
}


  applyFilter(event: Event) {
    const value = (event.target as HTMLInputElement).value.trim().toLowerCase();
    this.dataSource.filter = value;
  }

  addEmployee() {
  const dialogRef = this.dialog.open(EmployeeDialogComponent, { width: '600px', disableClose: true });
  dialogRef.afterClosed().subscribe(result => {
    if (result) this.store.dispatch(EmployeeActions.addEmployee({ employee: result }));
  });
}

editEmployee(employee: Employee) {
  const dialogRef = this.dialog.open(EmployeeDialogComponent, { width: '600px', data: { ...employee } });
  dialogRef.afterClosed().subscribe(result => {
    if (result) this.store.dispatch(EmployeeActions.updateEmployee({ id: employee.id!, employee: result }));
  });
}

deleteEmployee(employee: Employee) {
  const dialogRef = this.dialog.open(DeleteConfirmationComponent, { width: '400px' });
  dialogRef.afterClosed().subscribe(confirmed => {
    if (confirmed) this.store.dispatch(EmployeeActions.deleteEmployee({ id: employee.id! }));
  });
}
}