import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-filter-bar',
  imports: [FormsModule],
  templateUrl: './filter-bar.html',
  styleUrl: './filter-bar.css'
})
export class FilterBar {
  
  @Output() filter = new EventEmitter<{category?: string, startDate?: string, endDate?: string}>();

  category = '';
  startDate = '';
  endDate = '';

  onFilter() {
    this.filter.emit({ category: this.category, startDate: this.startDate, endDate: this.endDate });
  }
}
