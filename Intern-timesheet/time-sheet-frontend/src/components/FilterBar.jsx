import React from 'react';
import { Users } from 'lucide-react';
import '../css/FilterBar.css';

const FilterBar = ({ interns, filters, onFilterChange, onClearFilters, onSearch, loading }) => {
  return (
    <div className="filter-bar">
      <h3 className="filter-title">
        <Users className="filter-icon" /> Timesheet Filters
      </h3>
      <div className="filter-grid">
        <div className="filter-group">
          <label>Filter by Intern</label>
          <select name="internId" value={filters.internId} onChange={onFilterChange}>
            <option value="">All Interns</option>
            {interns.map((i) => (
              <option key={i.id} value={i.id}>
                {i.name} ({i.email})
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Filter by Date</label>
          <input type="date" name="date" value={filters.date} onChange={onFilterChange} />
        </div>

        <button onClick={onSearch} disabled={loading} className="btn btn-primary">
          {loading ? 'Searching...' : 'Search/Refresh'}
        </button>

        <button onClick={onClearFilters} className="btn btn-secondary">
          Clear Filters
        </button>
      </div>
    </div>
  );
};

export default FilterBar;
