import React, { useState, useEffect } from 'react';
import TestInterface from '../components/TestInterface';
import ResultsScreen from '../components/ResultsScreen';
import CandidateInfo from '../components/CandidateInfo';
import { questionsData } from '../data/questions';

export default function CandidateView() {
  const [candidateInfo, setCandidateInfo] = useState(null);
  const [testStarted, setTestStarted] = useState(false);
  const [testCompleted, setTestCompleted] = useState(false);
  const [answers, setAnswers] = useState({});
  const [results, setResults] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  const handleStartTest = (info) => {
    setCandidateInfo(info);
    setTestStarted(true);
    setCurrentQuestionIndex(0);
  };

  const handleSubmitAnswers = (submittedAnswers) => {
    setAnswers(submittedAnswers);
    
    // Calculate results
    let correctCount = 0;
    const detailedResults = questionsData.map((question, index) => {
      const isCorrect = submittedAnswers[index] === question.correctAnswer;
      if (isCorrect) correctCount++;
      return {
        questionId: index,
        question: question.question,
        category: question.category,
        selectedAnswer: submittedAnswers[index],
        correctAnswer: question.correctAnswer,
        isCorrect: isCorrect
      };
    });

    const score = Math.round((correctCount / questionsData.length) * 100);
    
    setResults({
      score: score,
      correctAnswers: correctCount,
      totalQuestions: questionsData.length,
      details: detailedResults,
      candidateName: candidateInfo.name,
      candidateEmail: candidateInfo.email,
      completedAt: new Date().toLocaleString()
    });

    setTestCompleted(true);

    // Save to localStorage for admin dashboard
    const savedResults = JSON.parse(localStorage.getItem('testResults') || '[]');
    savedResults.push({
      ...results,
      score: score,
      correctAnswers: correctCount,
      totalQuestions: questionsData.length,
      details: detailedResults,
      candidateName: candidateInfo.name,
      candidateEmail: candidateInfo.email,
      completedAt: new Date().toLocaleString(),
      id: Date.now()
    });
    localStorage.setItem('testResults', JSON.stringify(savedResults));
  };

  const handleResetTest = () => {
    setCandidateInfo(null);
    setTestStarted(false);
    setTestCompleted(false);
    setAnswers({});
    setResults(null);
    setCurrentQuestionIndex(0);
  };

  if (!testStarted && !testCompleted) {
    return <CandidateInfo onStartTest={handleStartTest} />;
  }

  if (testCompleted && results) {
    return <ResultsScreen results={results} onRetakeTest={handleResetTest} />;
  }

  return (
    <TestInterface
      questions={questionsData}
      candidateName={candidateInfo.name}
      onSubmitTest={handleSubmitAnswers}
      currentQuestionIndex={currentQuestionIndex}
      onQuestionChange={setCurrentQuestionIndex}
    />
  );
}