import React from 'react';
import { quizData } from './QuizData';
import './Result.css';

function DetailedResult({ allResults, totalScore }) {
  return (
    <div className="result-page">
      <div className="result-summary">
        <h1>CONGRATULATIONS!</h1>
        <div className="final-score-circle">
          <span>{totalScore}</span> / 80
        </div>
        <p>Your Admission Test Performance Summary</p>
      </div>

      {Object.keys(allResults).map((subName) => (
        <div key={subName} className="sub-review-section">
          <h2 className="sub-header-bar">{subName} - Review</h2>
          {quizData[subName].map((q, idx) => {
            const userAns = allResults[subName].userAnswers[idx];
            const isCorrect = userAns === q.correct;

            return (
              <div key={idx} className={`review-card ${isCorrect ? 'correct' : 'incorrect'}`}>
                <p className="q-title">Q{idx + 1}: {q.q}</p>
                <div className="ans-details">
                  <p>Your Answer: <span className="u-ans">{userAns || "Not Attempted"}</span></p>
                  {!isCorrect && <p>Correct Answer: <span className="c-ans">{q.correct}</span></p>}
                </div>
              </div>
            );
          })}
        </div>
      ))}
      <button className="print-btn" onClick={() => window.print()}>DOWNLOAD RESULT</button>
    </div>
  );
}

export default DetailedResult;