import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ExpenseService } from '../../services/expense.service';
import { Expense } from '../../model/expense.model';
import { FilterBar as FilterBarComponent } from '../filter-bar/filter-bar';
import { ExpenseForm as ExpenseFormComponent } from '../expense-form/expense-form'; 
import { handleHttpError } from '../../utils/error.handler'; // Assuming you kept the utility file for readability

@Component({
  selector: 'app-expense-list',
  standalone: true,
  imports: [CommonModule, FormsModule, FilterBarComponent, ExpenseFormComponent],
  templateUrl: './expense-list.html',
  styleUrl: './expense-list.css'
})
export class ExpenseList implements OnInit {
  expenses: Expense[] = [];
  editingExpense: Expense | null = null;

  constructor(private expenseService: ExpenseService) {}

  ngOnInit(): void {
    this.loadExpenses();
  }

  loadExpenses(): void {
    this.expenseService.getAll().subscribe({
      next: (data) => {
        this.expenses = data;
      },
      error: () => { 
        this.expenses = [];
      }
    });
  }

  // FIX 1: Method to set an expense for editing (referenced by onEdit in HTML)
  onEdit(expense: Expense): void {
    this.editingExpense = expense;
  }
  
  // Method to handle saving/updating an expense
  onSave(updatedExpense: Expense): void {
    if (updatedExpense.id) {
      this.expenseService.update(updatedExpense.id, updatedExpense).subscribe({
        next: () => {
          this.loadExpenses(); 
          this.editingExpense = null; 
        },
        error: () => { 
          // Error handled globally/in service
        }
      });
    }
  }

  // FIX 2: Method to cancel editing (referenced by onCancelEdit in HTML)
  onCancelEdit(): void {
    this.editingExpense = null;
  }

  onDelete(id: number): void {
    if (this.editingExpense?.id === id) {
      this.editingExpense = null;
    }

    this.expenseService.delete(id).subscribe({
      next: () => {
        this.loadExpenses();
      },
      error: () => {
        // Error handled globally/in service
      }
    });
  }

  onFilter(category?: string, startDate?: string, endDate?: string): void {
    this.editingExpense = null; 

    this.expenseService.filter(category, startDate, endDate).subscribe({
      next: (data) => {
        this.expenses = data;
      },
      error: () => {
        this.expenses = []; 
      }
    });
  }
}