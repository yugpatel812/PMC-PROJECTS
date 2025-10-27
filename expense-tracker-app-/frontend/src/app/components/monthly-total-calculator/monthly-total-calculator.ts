import { Component } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ExpenseService } from '../../services/expense.service';

@Component({
  selector: 'app-monthly-total-calculator',
  standalone: true,
  imports: [CommonModule, FormsModule, CurrencyPipe],
  templateUrl: './monthly-total-calculator.html',
  styleUrl: './monthly-total-calculator.css'
})
export class MonthlyTotalCalculator {
  month: number;
  year: number;
  monthlyTotal: number | null = null;
  message: string = '';
  // NEW: Property to hold the current year, accessible from the template
  currentYear: number;
  
  constructor(private expenseService: ExpenseService) {
    const now = new Date();
    // Initialize the current year
    this.currentYear = now.getFullYear();
    // Initialize with current month/year for convenience
    this.month = now.getMonth() + 1; // getMonth is 0-indexed (0-11)
    this.year = this.currentYear;
  }

  onCalculate(): void {
    // Basic input validation
    if (!this.month || !this.year || this.month < 1 || this.month > 12 || this.year < 2000) {
      alert('Please enter a valid month (1-12) and year (>= 2000).');
      return;
    }

    this.monthlyTotal = null;
    this.message = 'Calculating...';

    // Call the existing service method
    this.expenseService.getMonthlyTotal(this.month, this.year).subscribe({
      next: (res) => {
        this.monthlyTotal = res.total;
        
        const monthName = new Date(this.year, this.month - 1).toLocaleString('default', { month: 'long' });

        if (res.total === 0) {
          // No expense found pop-up
          alert(`No expenses found for ${monthName} ${this.year}.`);
          this.message = `No expenses found for ${monthName} ${this.year}.`;
        } else {
          // Display total expense
          this.message = `Showing total for ${monthName} ${this.year}:`;
        }
      },
      error: (err) => {
        console.error('Error fetching monthly total:', err);
        alert('An error occurred while fetching the monthly total.');
        this.message = 'Error calculating total.';
      }
    });
  }
}