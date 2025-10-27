import { Routes } from '@angular/router';
import { ExpenseList as ExpenseListComponent } from './components/expense-list/expense-list';
import { AddExpenseComponent } from './components/add-expense/add-expense';
import { MonthlyTotalCalculator } from './components/monthly-total-calculator/monthly-total-calculator'; // Added import

export const routes: Routes = [
  { path: '', component: ExpenseListComponent },             // Route for home ("/")
  { path: 'add-expense', component: AddExpenseComponent },   // Route for "/add-expense"
  { path: 'monthly-total', component: MonthlyTotalCalculator }, // New Route for monthly total
  { path: '**', redirectTo: '' }                             // Redirect unknown paths to home
];