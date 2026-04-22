import React, { useState, useEffect } from 'react';

export default function QuestionCard({
  question,
  questionIndex,
  selectedAnswer,
  onAnswerSelect,
  timeLeft
}) {
  return (
    <div className="question-card">
      <div className="question-header">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <h3 className="question-title">{question.question}</h3>
        </div>
        <span className="question-category">{question.category}</span>
      </div>

      <div className="question-options">
        {question.options.map((option, index) => (
          <label key={index} className="option-label">
            <input
              type="radio"
              name={`question-${questionIndex}`}
              value={index}
              checked={selectedAnswer === index}
              onChange={() => onAnswerSelect(questionIndex, index)}
              className="option-input"
            />
            <span className={`option-text ${selectedAnswer === index ? 'selected' : ''}`}>
              {option}
            </span>
          </label>
        ))}
      </div>
    </div>
  );
}
