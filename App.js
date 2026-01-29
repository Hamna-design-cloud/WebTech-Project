import React, { useState, useEffect, useCallback } from 'react';
import { Routes, Route, useNavigate, Navigate } from 'react-router-dom';
import { quizData as initialData } from './QuizData';
import Welcome from './Welcome';
import AdminPanel from './AdminPanel';
import TestDashboard from './TestDashboard';
import TestWindow from './TestWindow';
import DetailedResult from './DetailedResult';
import Instructions from './Instructions';
import ExamOverview from './ExamOverview';

function App() {
  const navigate = useNavigate();

  // 1. Data load karne ka function (Sync ensure karne ke liye)
  const getLatestData = () => {
    const saved = localStorage.getItem('customQuizData');
    return saved ? JSON.parse(saved) : initialData;
  };

  const [currentQuizData, setCurrentQuizData] = useState(getLatestData());
  const [sectionSettings, setSectionSettings] = useState(() => {
    const saved = localStorage.getItem('sectionSettings');
    return saved ? JSON.parse(saved) : { 
      English: { time: 25, questions: 20 },
      "Basic Math": { time: 25, questions: 20 },
      "Advance Math": { time: 25, questions: 20 },
      GK: { time: 25, questions: 20 }
    };
  });

  const [completedSections, setCompletedSections] = useState({});
  const [activeSubject, setActiveSubject] = useState(null);

  // 2. 🔥 LIVE SYNC: Agar kisi aur tab mein bhi change ho toh refresh ho jaye
  useEffect(() => {
    const handleSync = () => setCurrentQuizData(getLatestData());
    window.addEventListener('storage', handleSync);
    return () => window.removeEventListener('storage', handleSync);
  }, []);

  // 3. Admin Update Logic (Deep Copy ensure karti hai refresh)
  const updateQuizConfig = useCallback((newData, newSettings) => {
    // Reference break karne ke liye stringify-parse use kiya
    const cleanedData = JSON.parse(JSON.stringify(newData));
    const cleanedSettings = JSON.parse(JSON.stringify(newSettings));

    setCurrentQuizData(cleanedData);
    setSectionSettings(cleanedSettings);

    localStorage.setItem('customQuizData', JSON.stringify(cleanedData));
    localStorage.setItem('sectionSettings', JSON.stringify(cleanedSettings));
  }, []);

  const handleSectionComplete = (subjectName, score, userAnswers) => {
    const updatedResults = { ...completedSections, [subjectName]: { score, userAnswers } };
    setCompletedSections(updatedResults);
    setActiveSubject(null);

    if (Object.keys(updatedResults).length === 4) {
      const studentInfo = JSON.parse(localStorage.getItem('temp_student_info') || '{}');
      const totalScore = Object.values(updatedResults).reduce((acc, curr) => acc + curr.score, 0);
      
      const adminResults = JSON.parse(localStorage.getItem('allResults') || '[]');
      adminResults.push({ studentInfo, total: totalScore, date: new Date().toLocaleString() });
      localStorage.setItem('allResults', JSON.stringify(adminResults));

      navigate('/result');
    } else {
      navigate('/dashboard');
    }
  };

  return (
    <Routes>
      <Route path="/" element={<Welcome />} />
      <Route path="/instructions" element={<Instructions />} />
      <Route path="/overview" element={<ExamOverview />} />
      
      {/* Admin Panel */}
      <Route path="/admin" element={
        <AdminPanel 
          quizData={currentQuizData} 
          sectionSettings={sectionSettings} 
          onUpdate={updateQuizConfig} 
        />
      } />

      {/* Dashboard - Force refresh on data change */}
      <Route path="/dashboard" element={
        <TestDashboard 
          key={JSON.stringify(currentQuizData)} 
          completedSections={completedSections} 
          onStartSubject={(sub) => { 
            setActiveSubject(sub); 
            navigate('/test-window'); 
          }} 
        />
      } />

      {/* 🔥 TEST WINDOW: Iski KEY sabse important hai sync ke liye */}
      <Route path="/test-window" element={
        activeSubject ? (
          <TestWindow 
            key={`${activeSubject}-${currentQuizData[activeSubject]?.length}`} 
            subject={activeSubject} 
            questions={currentQuizData[activeSubject].slice(0, sectionSettings[activeSubject].questions)} 
            timeLimit={sectionSettings[activeSubject].time} 
            onSectionComplete={handleSectionComplete} 
          />
        ) : <Navigate to="/dashboard" />
      } />

      <Route path="/result" element={
        <DetailedResult 
          allResults={completedSections} 
          totalScore={Object.values(completedSections).reduce((a,c)=>a+c.score,0)} 
        />
      } />

      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default App;