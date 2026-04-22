import React, { useState, useEffect } from 'react';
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
  const [timeLeft, setTimeLeft] = useState(10);
  const [timeExpired, setTimeExpired] = useState(false);

  // Timer effect for each question
  useEffect(() => {
    setTimeLeft(10);
    setTimeExpired(false);
  }, [currentQuestionIndex]);

  useEffect(() => {
    if (timeExpired) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setTimeExpired(true);
          // Auto move to next question when time expires
          if (currentQuestionIndex < questions.length - 1) {
            onQuestionChange(currentQuestionIndex + 1);
          } else {
            // If on last question, submit automatically
            handleSubmitTest();
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeExpired, currentQuestionIndex, questions.length, onQuestionChange]);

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
          <div className={`timer-display ${timeLeft <= 3 ? 'warning' : ''}`}>
            ⏱️ {timeLeft}s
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
            timeLeft={timeLeft}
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
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Submit Test?</h2>
            <p>Are you sure you want to submit your test? You cannot change your answers after submission.</p>
            <div className="modal-buttons">
              <button
                className="modal-btn-confirm"
                onClick={handleSubmitTest}
              >
                Yes, Submit
              </button>
              <button
                className="modal-btn-cancel"
                onClick={() => setShowConfirmSubmit(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
