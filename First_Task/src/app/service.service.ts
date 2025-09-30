import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { delay, Observable } from 'rxjs';

export interface Employee {
  id?: number;
  name: string;
  email: string;
  mobile: string;
  country: string;
  state: string;
  district: string; 
}

@Injectable({ providedIn: 'root' })
export class ServiceService {
  private apiUrl = 'https://669b3f09276e45187d34eb4e.mockapi.io/api/v1/employee';

  constructor(private http: HttpClient) {}

  getAllEmployees(): Observable<Employee[]> {
    return this.http.get<Employee[]>(this.apiUrl);
  }

  addEmployee(employee: Employee): Observable<Employee> {
    return this.http.post<Employee>(this.apiUrl, employee);
  }

  updateEmployee(id: number, employee: Employee): Observable<Employee> {
    return this.http.put<Employee>(`${this.apiUrl}/${id}`, employee);
  }

  deleteEmployee(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
  getCountries(): Observable<string[]> {
  return this.http.get<string[]>('https://669b3f09276e45187d34eb4e.mockapi.io/api/v1/country').pipe(
    delay(3000)
  ); 
}

}
