import React from 'react';

export default function ResultsFilter({ onFilter, filterCategory, searchQuery }) {
  return (
    <div className="filter-container">
      <div className="filter-group">
        <label htmlFor="search">Search by Name or Email</label>
        <input
          type="text"
          id="search"
          placeholder="Enter name or email..."
          value={searchQuery}
          onChange={(e) => onFilter(filterCategory, e.target.value)}
          className="search-input"
        />
      </div>

      <div className="filter-group">
        <label htmlFor="category">Filter by Status</label>
        <select
          id="category"
          value={filterCategory}
          onChange={(e) => onFilter(e.target.value, searchQuery)}
          className="filter-select"
        >
          <option value="all">All Results</option>
          <option value="passed">Passed (70% and above)</option>
          <option value="failed">Failed (Below 70%)</option>
        </select>
      </div>
    </div>
  );
}