import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ExpenseService } from '../../services/expense.service';
import { Expense } from '../../model/expense.model';
import { ExpenseForm as ExpenseFormComponent } from '../expense-form/expense-form';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-expense',
  standalone: true,
  imports: [CommonModule, ExpenseFormComponent],
  templateUrl: './add-expense.html',
  styleUrl: './add-expense.css'
})
export class AddExpenseComponent {
  constructor(private expenseService: ExpenseService, private router: Router) {}


  onSave(newExpense: Expense) {
    this.expenseService.create(newExpense).subscribe({
      next: (data) => {
        console.log('Expense created successfully', data);
        this.router.navigate(['/']);
      },
      error: (err) => { // NEW: Error Handler
        alert(`Failed to add expense: ${err.message}`);
      }
    });
  }
}