import { Component, EventEmitter, Output, Input, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Expense } from '../../model/expense.model';
import { CommonModule } from '@angular/common'; // Import CommonModule for ngIf in template

@Component({
  selector: 'app-expense-form',
  imports: [FormsModule, CommonModule], // Added CommonModule for *ngIf in template
  templateUrl: './expense-form.html',
  styleUrl: './expense-form.css',
  standalone: true
})
export class ExpenseForm implements OnInit {
@Output() saveExpense = new EventEmitter<Expense>();
@Output() cancelEdit = new EventEmitter<void>();

@Input() expenseToEdit: Expense | null = null;

  expense: Expense = { title: '', amount: 0, category: '', date: '' };

  ngOnInit(): void {
    // If an expenseToEdit is passed, initialize the local expense with a copy of it
    if (this.expenseToEdit) {
      // Create a copy to prevent changing the object passed by reference until saved
      this.expense = { ...this.expenseToEdit };
    }
  }

  //validation & emitting event
  onSubmit() {
    if (!this.expense.title || !this.expense.amount || !this.expense.category || !this.expense.date) {
      alert('Please fill all fields');
      return;
    }
    // Basic validation for positive amount
    if (this.expense.amount <= 0) {
      alert('Amount must be a positive number');
      return;
    }

    this.saveExpense.emit(this.expense);
    
    // Only clear the form if it was a new expense (not for editing)
    if (!this.expenseToEdit) {
      this.expense = { title: '', amount: 0, category: '', date: '' };
    }
  }

  onCancel() {
    this.cancelEdit.emit();
  }
}