import React, { useState } from 'react';

export default function AdminResults({
  results,
  selectedResult,
  onSelectResult,
  onDeleteResult
}) {
  const [expandedDetails, setExpandedDetails] = useState({});

  const toggleDetails = (id) => {
    setExpandedDetails({
      ...expandedDetails,
      [id]: !expandedDetails[id]
    });
  };

  if (results.length === 0) {
    return (
      <div className="empty-state">
        <p>No test results found</p>
      </div>
    );
  }

  return (
    <div className="admin-results">
      <div className="results-table-wrapper">
        <table className="results-table">
          <thead>
            <tr>
              <th>Candidate Name</th>
              <th>Email</th>
              <th>Score</th>
              <th>Correct Answers</th>
              <th>Status</th>
              <th>Completed</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {results.map((result) => {
              const isPassed = result.score >= 70;
              return (
                <React.Fragment key={result.id}>
                  <tr className={selectedResult?.id === result.id ? 'selected' : ''}>
                    <td className="name-cell">{result.candidateName}</td>
                    <td>{result.candidateEmail}</td>
                    <td className="score-cell">
                      <span className={`score-badge ${isPassed ? 'passed' : 'failed'}`}>
                        {result.score}%
                      </span>
                    </td>
                    <td>{result.correctAnswers}/{result.totalQuestions}</td>
                    <td>
                      <span className={`status-badge ${isPassed ? 'passed' : 'failed'}`}>
                        {isPassed ? 'PASSED' : 'FAILED'}
                      </span>
                    </td>
                    <td className="date-cell">{result.completedAt}</td>
                    <td className="actions-cell">
                      <button
                        className="action-btn view-btn"
                        onClick={() => onSelectResult(result)}
                      >
                        View
                      </button>
                      <button
                        className="action-btn delete-btn"
                        onClick={() => {
                          if (confirm('Are you sure you want to delete this result?')) {
                            onDeleteResult(result.id);
                          }
                        }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                  {selectedResult?.id === result.id && expandedDetails[result.id] && (
                    <tr className="detail-row">
                      <td colSpan="7">
                        <div className="detail-expansion">
                          <h4>Question-by-Question Breakdown</h4>
                          <div className="question-breakdown">
                            {result.details.map((detail, index) => (
                              <div key={index} className={`breakdown-item ${detail.isCorrect ? 'correct' : 'incorrect'}`}>
                                <div className="breakdown-header">
                                  <span className="breakdown-badge">{detail.isCorrect ? '✓' : '✗'}</span>
                                  <span className="breakdown-q">Q{detail.questionId + 1}</span>
                                  <span className="breakdown-category">{detail.category}</span>
                                </div>
                                <div className="breakdown-question">{detail.question}</div>
                                <div className="breakdown-answer">
                                  <span>Your: {String.fromCharCode(65 + (detail.selectedAnswer ?? -1))}</span>
                                  {!detail.isCorrect && (
                                    <span className="correct">Correct: {String.fromCharCode(65 + detail.correctAnswer)}</span>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                  {selectedResult?.id === result.id && (
                    <tr className="action-row">
                      <td colSpan="7">
                        <button
                          className="btn-secondary"
                          onClick={() => toggleDetails(result.id)}
                        >
                          {expandedDetails[result.id] ? 'Hide Details' : 'Show Details'}
                        </button>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}