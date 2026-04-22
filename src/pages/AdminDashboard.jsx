import React, { useState, useEffect } from 'react';
import AdminResults from '../components/AdminResults';
import ResultsFilter from '../components/ResultsFilter';

export default function AdminDashboard() {
  const [allResults, setAllResults] = useState([]);
  const [filteredResults, setFilteredResults] = useState([]);
  const [selectedResult, setSelectedResult] = useState(null);
  const [filterCategory, setFilterCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const savedResults = JSON.parse(localStorage.getItem('testResults') || '[]');
    setAllResults(savedResults);
    setFilteredResults(savedResults);
  }, []);

  const handleFilter = (category, search) => {
    setFilterCategory(category);
    setSearchQuery(search);

    let filtered = allResults;

    if (search) {
      filtered = filtered.filter(result =>
        result.candidateName.toLowerCase().includes(search.toLowerCase()) ||
        result.candidateEmail.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category !== 'all') {
      filtered = filtered.filter(result => {
        if (category === 'passed') return result.score >= 70;
        if (category === 'failed') return result.score < 70;
        return true;
      });
    }

    setFilteredResults(filtered);
  };

  const handleDeleteResult = (id) => {
    const updated = allResults.filter(result => result.id !== id);
    setAllResults(updated);
    setFilteredResults(updated);
    localStorage.setItem('testResults', JSON.stringify(updated));
    setSelectedResult(null);
  };

  const handleExportCSV = () => {
    if (filteredResults.length === 0) {
      alert('No results to export');
      return;
    }

    const headers = ['Name', 'Email', 'Score', 'Correct Answers', 'Total Questions', 'Completed At'];
    const rows = filteredResults.map(result => [
      result.candidateName,
      result.candidateEmail,
      result.score + '%',
      result.correctAnswers,
      result.totalQuestions,
      result.completedAt
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/csv;charset=utf-8,' + encodeURIComponent(csvContent));
    element.setAttribute('download', 'test-results.csv');
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h1>Admin Dashboard</h1>
        <div className="admin-stats">
          <div className="stat-card">
            <div className="stat-label">Total Tests</div>
            <div className="stat-value">{allResults.length}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Average Score</div>
            <div className="stat-value">
              {allResults.length > 0
                ? Math.round(allResults.reduce((sum, r) => sum + r.score, 0) / allResults.length)
                : 0}%
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Pass Rate</div>
            <div className="stat-value">
              {allResults.length > 0
                ? Math.round((allResults.filter(r => r.score >= 70).length / allResults.length) * 100)
                : 0}%
            </div>
          </div>
        </div>
      </div>

      <div className="admin-content">
        <div className="admin-filters">
          <ResultsFilter
            onFilter={handleFilter}
            filterCategory={filterCategory}
            searchQuery={searchQuery}
          />
          <button className="export-btn" onClick={handleExportCSV}>
            📥 Export to CSV
          </button>
        </div>

        <div className="admin-results-container">
          <AdminResults
            results={filteredResults}
            selectedResult={selectedResult}
            onSelectResult={setSelectedResult}
            onDeleteResult={handleDeleteResult}
          />
        </div>
      </div>
    </div>
  );
}