import React, { useState } from 'react';
import QuestionCard from './QuestionCard';

export default function TestInterface({
  questions,
  candidateName,
  onSubmitTest,
  currentQuestionIndex,
  onQuestionChange
}) {
  const [answers, setAnswers] = useState({});
  const [showConfirmSubmit, setShowConfirmSubmit] = useState(false);

  const handleAnswerSelect = (questionIndex, answer) => {
    setAnswers({
      ...answers,
      [questionIndex]: answer
    });
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      onQuestionChange(currentQuestionIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      onQuestionChange(currentQuestionIndex - 1);
    }
  };

  const handleGoToQuestion = (index) => {
    onQuestionChange(index);
  };

  const handleSubmitTest = () => {
    const answeredCount = Object.keys(answers).length;
    if (answeredCount < questions.length) {
      alert(`You have ${questions.length - answeredCount} unanswered questions. Are you sure you want to submit?`);
    }
    onSubmitTest(answers);
  };

  const currentQuestion = questions[currentQuestionIndex];
  const answeredCount = Object.keys(answers).length;
  const progressPercentage = Math.round(((currentQuestionIndex + 1) / questions.length) * 100);

  return (
    <div className="test-interface-container">
      <div className="test-header">
        <div className="test-header-left">
          <h2>MS Office Skills Assessment</h2>
          <p className="candidate-name">👤 {candidateName}</p>
        </div>
        <div className="test-header-right">
          <div className="progress-indicator">
            <div className="progress-text">Question {currentQuestionIndex + 1} of {questions.length}</div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${progressPercentage}%` }}></div>
            </div>
            <div className="answered-count">{answeredCount} answered</div>
          </div>
        </div>
      </div>

      <div className="test-content">
        <div className="question-section">
          <QuestionCard
            question={currentQuestion}
            questionIndex={currentQuestionIndex}
            selectedAnswer={answers[currentQuestionIndex]}
            onAnswerSelect={handleAnswerSelect}
          />

          <div className="question-navigation">
            <button
              className="btn-secondary"
              onClick={handlePrevious}
              disabled={currentQuestionIndex === 0}
            >
              ← Previous
            </button>
            <button
              className="btn-secondary"
              onClick={handleNext}
              disabled={currentQuestionIndex === questions.length - 1}
            >
              Next →
            </button>
          </div>
        </div>

        <div className="question-sidebar">
          <h3>Question Navigator</h3>
          <div className="question-grid">
            {questions.map((_, index) => (
              <button
                key={index}
                className={`question-btn ${
                  index === currentQuestionIndex ? 'active' : ''
                } ${answers[index] ? 'answered' : 'unanswered'}`}
                onClick={() => handleGoToQuestion(index)}
                title={`Question ${index + 1}`}
              >
                {index + 1}
              </button>
            ))}
          </div>

          <div className="legend">
            <div className="legend-item">
              <span className="legend-color answered"></span>
              <span>Answered</span>
            </div>
            <div className="legend-item">
              <span className="legend-color unanswered"></span>
              <span>Unanswered</span>
            </div>
          </div>

          <button
            className="btn-primary btn-submit"
            onClick={() => setShowConfirmSubmit(true)}
          >
            Submit Test
          </button>
        </div>
      </div>

      {showConfirmSubmit && (
        <div className="modal-overlay" onClick={() => setShowConfirmSubmit(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>Submit Test?</h3>
            <p>You have answered {answeredCount} out of {questions.length} questions.</p>
            {answeredCount < questions.length && (
              <p className="warning">⚠️ {questions.length - answeredCount} questions remain unanswered.</p>
            )}
            <p>Once submitted, you cannot retake this test.</p>
            <div className="modal-buttons">
              <button className="btn-secondary" onClick={() => setShowConfirmSubmit(false)}>
                Continue Test
              </button>
              <button className="btn-primary" onClick={handleSubmitTest}>
                Submit Test
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}