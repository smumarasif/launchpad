import React from 'react';

export default function ResultsScreen({ results, onRetakeTest }) {
  const isPassed = results.score >= 70;
  const categoryBreakdown = {};

  results.details.forEach(detail => {
    if (!categoryBreakdown[detail.category]) {
      categoryBreakdown[detail.category] = { correct: 0, total: 0 };
    }
    categoryBreakdown[detail.category].total++;
    if (detail.isCorrect) categoryBreakdown[detail.category].correct++;
  });

  return (
    <div className="results-container">
      <div className="results-card">
        <div className={`results-header ${isPassed ? 'passed' : 'failed'}`}>
          <div className="results-badge">
            {isPassed ? '✅' : '❌'}
          </div>
          <h1>{isPassed ? 'Congratulations!' : 'Test Completed'}</h1>
          <p className="results-message">
            {isPassed
              ? 'You have successfully passed the assessment!'
              : 'You did not pass this time. Review the answers below.'}
          </p>
        </div>

        <div className="results-score-section">
          <div className="score-display">
            <div className="score-circle">
              <div className="score-percentage">{results.score}%</div>
            </div>
            <div className="score-details">
              <p className="score-info">Correct Answers: <strong>{results.correctAnswers}/{results.totalQuestions}</strong></p>
              <p className="score-info">Completed: <strong>{results.completedAt}</strong></p>
            </div>
          </div>
        </div>

        <div className="results-breakdown">
          <h2>Performance by Category</h2>
          <div className="category-grid">
            {Object.entries(categoryBreakdown).map(([category, stats]) => {
              const categoryPercentage = Math.round((stats.correct / stats.total) * 100);
              return (
                <div key={category} className="category-card">
                  <h4>{category}</h4>
                  <div className="category-score">
                    <span className="category-percentage">{categoryPercentage}%</span>
                    <span className="category-ratio">{stats.correct}/{stats.total}</span>
                  </div>
                  <div className="category-bar">
                    <div className="category-fill" style={{ width: `${categoryPercentage}%` }}></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="results-detailed">
          <h2>Detailed Results</h2>
          <div className="detailed-list">
            {results.details.map((detail, index) => (
              <div key={index} className={`detail-item ${detail.isCorrect ? 'correct' : 'incorrect'}`}>
                <div className="detail-header">
                  <span className="detail-badge">{detail.isCorrect ? '✓' : '✗'}</span>
                  <span className="detail-number">Question {detail.questionId + 1}</span>
                  <span className="detail-category">{detail.category}</span>
                </div>
                <div className="detail-question">{detail.question}</div>
                <div className="detail-answer">
                  <div className="answer-item">
                    <span className="answer-label">Your Answer:</span>
                    <span className={`answer-text ${detail.isCorrect ? 'correct-answer' : 'wrong-answer'}`}>
                      {detail.selectedAnswer !== undefined && detail.selectedAnswer !== null
                        ? String.fromCharCode(65 + detail.selectedAnswer)
                        : 'Not answered'}
                    </span>
                  </div>
                  {!detail.isCorrect && (
                    <div className="answer-item">
                      <span className="answer-label">Correct Answer:</span>
                      <span className="correct-answer">{String.fromCharCode(65 + detail.correctAnswer)}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="results-actions">
          <button className="btn-primary" onClick={onRetakeTest}>
            Take Another Test
          </button>
        </div>
      </div>
    </div>
  );
}