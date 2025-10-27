import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Expense } from '../model/expense.model';
import { handleHttpError } from '../utils/error.handler'; // NEW: Import the utility function

@Injectable({ providedIn: 'root' })
export class ExpenseService {
  private API_URL = 'http://localhost:5050/api/expenses';

  constructor(private http: HttpClient) {}

  // The simplified service methods now pipe through the imported utility function
  
  getAll(): Observable<Expense[]> {
    return this.http.get<Expense[]>(this.API_URL).pipe(
      catchError(handleHttpError)
    );
  }

  create(expense: Expense): Observable<Expense> {
    return this.http.post<Expense>(this.API_URL, expense).pipe(
      catchError(handleHttpError)
    );
  }

  update(id: number, expense: Expense): Observable<Expense> {
    return this.http.put<Expense>(`${this.API_URL}/${id}`, expense).pipe(
      catchError(handleHttpError)
    );
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.API_URL}/${id}`).pipe(
      catchError(handleHttpError)
    );
  }

  filter(category?: string, startDate?: string, endDate?: string): Observable<Expense[]> {
    const params: any = {};
    if (category) params.category = category;
    if (startDate && endDate) {
      params.startDate = startDate;
      params.endDate = endDate;
    }
    return this.http.get<Expense[]>(`${this.API_URL}/filter`, { params: params }).pipe(
      catchError(handleHttpError)
    );
  }

  getMonthlyTotal(month: number, year: number): Observable<{ total: number }> {
    return this.http.get<{ total: number }>(`${this.API_URL}/monthly-total`, {
      params: { month, year },
    }).pipe(
      catchError(handleHttpError)
    );
  }
}