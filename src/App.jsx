import React, { useState, useEffect } from 'react';
import { Menu, X, Brain, Zap, BookOpen, Network, AlertCircle, BookMarked, BarChart3, Plus, Folder, Settings, User, Sun, Moon, Upload, Sparkles, FileText, XCircle, Play, Pause, Check, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

const AcestudyApp = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [darkMode, setDarkMode] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(true);
  const [onboardingStep, setOnboardingStep] = useState(1);
  const [studySetup, setStudySetup] = useState({
    hours: '',
    subjects: '',
    topics: '',
    files: []
  });
  const [isDragging, setIsDragging] = useState(false);
  const [folders, setFolders] = useState([
    { id: 1, name: 'Business Ethics', sets: 3 },
    { id: 2, name: 'Accounting 101', sets: 5 }
  ]);
  const [currentFlashcards, setCurrentFlashcards] = useState([
    {
      id: 1,
      question: "What is the primary function of mitochondria?",
      options: ["Protein synthesis", "Energy production", "DNA replication", "Cell division"],
      correctAnswer: 1
    },
    {
      id: 2,
      question: "Which programming paradigm focuses on objects and classes?",
      options: ["Functional", "Object-Oriented", "Procedural", "Logic"],
      correctAnswer: 1
    }
  ]);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [difficultCards, setDifficultCards] = useState([]);
  const [studyStats, setStudyStats] = useState({
    cardsMastered: 0,
    quizAverage: 0,
    studyTime: 0,
    streak: 0,
    totalCards: 0,
    correctAnswers: 0,
    totalAnswers: 0,
    sessionsCompleted: 0,
    lastStudyDate: null
  });
  const [timerActive, setTimerActive] = useState(false);
  const [timerMinutes, setTimerMinutes] = useState(45);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [isBreak, setIsBreak] = useState(false);
  const [loading, setLoading] = useState(false);
  const [statsUpdated, setStatsUpdated] = useState(false);

  // Use environment variable for production, fallback to /api for development
  const API_URL = import.meta.env.VITE_API_URL || 
                  (window.location.hostname.includes('vercel.app') 
                    ? 'https://acestudy-production.up.railway.app' 
                    : '/api');

  // Load stats from localStorage and backend on mount
  useEffect(() => {
    const onboardingComplete = localStorage.getItem('onboardingComplete');
    if (onboardingComplete === 'true') {
      setShowOnboarding(false);
    }
    
    // Load stats from localStorage
    const savedStats = localStorage.getItem('studyStats');
    if (savedStats) {
      const parsed = JSON.parse(savedStats);
      setStudyStats(parsed);
      updateStreak(parsed);
    }
    
    // Fetch stats from backend
    fetchStats();
  }, []);

  // Save stats to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('studyStats', JSON.stringify(studyStats));
  }, [studyStats]);

  // Fetch stats from backend
  const fetchStats = async () => {
    try {
      const response = await fetch(`${API_URL}/stats`);
      const data = await response.json();
      if (data.success && data.stats) {
        setStudyStats(prev => ({...prev, ...data.stats}));
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  // Update stats to backend
  const updateStats = async (newStats) => {
    try {
      await fetch(`${API_URL}/stats`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newStats)
      });
      
      // Show update indicator
      setStatsUpdated(true);
      setTimeout(() => setStatsUpdated(false), 2000);
    } catch (error) {
      console.error('Error updating stats:', error);
    }
  };

  // Calculate and update streak
  const updateStreak = (stats) => {
    const today = new Date().toDateString();
    const lastStudy = stats.lastStudyDate ? new Date(stats.lastStudyDate).toDateString() : null;
    
    if (lastStudy === today) {
      // Already studied today, keep streak
      return;
    }
    
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toDateString();
    
    if (lastStudy === yesterdayStr) {
      // Studied yesterday, increment streak
      const newStats = {
        ...stats,
        streak: stats.streak + 1,
        lastStudyDate: new Date().toISOString()
      };
      setStudyStats(newStats);
      updateStats(newStats);
    } else if (!lastStudy) {
      // First time studying
      const newStats = {
        ...stats,
        streak: 1,
        lastStudyDate: new Date().toISOString()
      };
      setStudyStats(newStats);
      updateStats(newStats);
    } else {
      // Streak broken, reset to 1
      const newStats = {
        ...stats,
        streak: 1,
        lastStudyDate: new Date().toISOString()
      };
      setStudyStats(newStats);
      updateStats(newStats);
    }
  };

  useEffect(() => {
    let interval;
    if (timerActive && (timerMinutes > 0 || timerSeconds > 0)) {
      interval = setInterval(() => {
        if (timerSeconds === 0) {
          if (timerMinutes === 0) {
            setTimerActive(false);
            handleTimerComplete();
          } else {
            setTimerMinutes(timerMinutes - 1);
            setTimerSeconds(59);
            // Track study time (every minute during study mode, not break)
            if (!isBreak) {
              const newStats = {
                ...studyStats,
                studyTime: studyStats.studyTime + (1/60) // Add 1 minute in hours
              };
              setStudyStats(newStats);
              updateStats(newStats);
            }
          }
        } else {
          setTimerSeconds(timerSeconds - 1);
        }
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timerActive, timerMinutes, timerSeconds, isBreak, studyStats]);

  const handleTimerComplete = () => {
    if (isBreak) {
      setIsBreak(false);
      setTimerMinutes(45);
      setTimerSeconds(0);
    } else {
      // Study session completed
      setIsBreak(true);
      setTimerMinutes(15);
      setTimerSeconds(0);
      
      // Update sessions completed
      const newStats = {
        ...studyStats,
        sessionsCompleted: studyStats.sessionsCompleted + 1,
        studyTime: studyStats.studyTime + 0.75 // 45 minutes = 0.75 hours
      };
      setStudyStats(newStats);
      updateStats(newStats);
      updateStreak(newStats);
    }
  };

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    setStudySetup({...studySetup, files: [...studySetup.files, ...files]});
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const files = Array.from(e.dataTransfer.files);
    setStudySetup({...studySetup, files: [...studySetup.files, ...files]});
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const removeFile = (index) => {
    const newFiles = studySetup.files.filter((_, i) => i !== index);
    setStudySetup({...studySetup, files: newFiles});
  };

  const handleOnboardingNext = () => {
    if (onboardingStep < 3) {
      setOnboardingStep(onboardingStep + 1);
    } else {
      submitOnboarding();
    }
  };

  const submitOnboarding = async () => {
    setLoading(true);
    
    try {
      const formData = new FormData();
      formData.append('hours', studySetup.hours);
      formData.append('subjects', studySetup.subjects);
      formData.append('topics', studySetup.topics);
      
      // Append files
      studySetup.files.forEach(file => {
        formData.append('files', file);
      });
      
      const response = await fetch(`${API_URL}/study-session`, {
        method: 'POST',
        body: formData
      });
      
      const data = await response.json();
      
      if (data.success && data.flashcards) {
        setCurrentFlashcards(data.flashcards);
        
        // Update stats with total cards
        const newStats = {
          ...studyStats,
          totalCards: data.flashcards.length
        };
        setStudyStats(newStats);
        updateStats(newStats);
        
        localStorage.setItem('onboardingComplete', 'true');
        setShowOnboarding(false);
        setActiveTab('flashcards'); // Go directly to flashcards
      } else {
        alert('Error generating flashcards. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting onboarding:', error);
      alert('Error processing your files. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const markCardDifficult = () => {
    const card = currentFlashcards[currentCardIndex];
    setDifficultCards([...difficultCards, card]);
    nextCard();
  };

  const markCardMastered = () => {
    const newStats = {
      ...studyStats,
      cardsMastered: studyStats.cardsMastered + 1,
      totalCards: studyStats.totalCards + 1
    };
    setStudyStats(newStats);
    updateStats(newStats);
    updateStreak(newStats);
    nextCard();
  };

  const nextCard = () => {
    if (currentCardIndex < currentFlashcards.length - 1) {
      setCurrentCardIndex(currentCardIndex + 1);
      setShowAnswer(false);
      setSelectedAnswer(null);
    }
  };

  const previousCard = () => {
    if (currentCardIndex > 0) {
      setCurrentCardIndex(currentCardIndex - 1);
      setShowAnswer(false);
      setSelectedAnswer(null);
    }
  };

  const handleAnswerSelect = (index) => {
    setSelectedAnswer(index);
    setShowAnswer(true);
    
    // Track answer for quiz average
    const card = currentFlashcards[currentCardIndex];
    const isCorrect = index === card.correctAnswer;
    
    const newStats = {
      ...studyStats,
      totalAnswers: studyStats.totalAnswers + 1,
      correctAnswers: studyStats.correctAnswers + (isCorrect ? 1 : 0),
      quizAverage: Math.round(((studyStats.correctAnswers + (isCorrect ? 1 : 0)) / (studyStats.totalAnswers + 1)) * 100)
    };
    
    setStudyStats(newStats);
    updateStats(newStats);
  };

  const theme = {
    dark: {
      bg: 'bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950',
      cardBg: 'bg-slate-900/40',
      cardBorder: 'border-purple-500/20',
      cardHover: 'hover:border-purple-400/40',
      text: 'text-white',
      textSecondary: 'text-gray-400',
      sidebar: 'bg-slate-950/90',
      sidebarBorder: 'border-purple-900/30',
      input: 'bg-slate-900/50 border-purple-800/30 text-white',
      gradient: 'from-purple-600 to-cyan-600',
      gradientHover: 'from-purple-500 to-cyan-500',
      activeTab: 'bg-gradient-to-r from-purple-900/40 to-cyan-900/40 border-purple-400/50',
      glow: 'shadow-purple-500/20',
      accentPrimary: 'text-purple-400',
      accentSecondary: 'text-cyan-400'
    },
    light: {
      bg: 'bg-gradient-to-br from-blue-50 via-purple-50 to-cyan-50',
      cardBg: 'bg-white/70',
      cardBorder: 'border-purple-200/50',
      cardHover: 'hover:border-purple-400/60',
      text: 'text-gray-900',
      textSecondary: 'text-gray-600',
      sidebar: 'bg-white/80',
      sidebarBorder: 'border-purple-200/40',
      input: 'bg-white/80 border-purple-300/40 text-gray-900',
      gradient: 'from-purple-600 to-cyan-600',
      gradientHover: 'from-purple-500 to-cyan-500',
      activeTab: 'bg-gradient-to-r from-purple-100/70 to-cyan-100/70 border-purple-400/60',
      glow: 'shadow-purple-300/30',
      accentPrimary: 'text-purple-600',
      accentSecondary: 'text-cyan-600'
    }
  };

  const t = darkMode ? theme.dark : theme.light;

  const tabs = [
    { id: 'dashboard', name: 'Dashboard', icon: BarChart3 },
    { id: 'summary', name: 'Summary', icon: Zap },
    { id: 'flashcards', name: 'Flashcards', icon: BookOpen },
    { id: 'quiz', name: 'Quiz Mode', icon: Brain },
    { id: 'mindmap', name: 'Mind Map', icon: Network },
    { id: 'difficult', name: 'Difficult Deck', icon: AlertCircle },
    { id: 'reading', name: 'Analytical Reading', icon: BookMarked }
  ];

  const renderOnboarding = () => (
    <div className={`fixed inset-0 z-50 flex items-center justify-center ${t.bg} backdrop-blur-3xl`}>
      <div className={`max-w-2xl w-full mx-4 ${t.cardBg} backdrop-blur-3xl rounded-3xl p-12 border-2 ${t.cardBorder} ${t.glow} shadow-2xl`}>
        <div className="flex items-center justify-center mb-8">
          <div className={`w-20 h-20 bg-gradient-to-br ${t.gradient} rounded-2xl flex items-center justify-center shadow-2xl ${t.glow} transform rotate-12`}>
            <Brain size={40} className="text-white transform -rotate-12" />
          </div>
        </div>

        {onboardingStep === 1 && (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className={`text-4xl font-bold mb-3 bg-gradient-to-r ${t.gradient} bg-clip-text text-transparent`}>
                Welcome to Acestudy
              </h2>
              <p className={`text-lg ${t.textSecondary}`}>
                Let's personalize your learning experience
              </p>
            </div>
            <div className="space-y-4">
              <div>
                <label className={`${t.text} text-sm mb-2 block font-semibold flex items-center space-x-2`}>
                  <Sparkles size={16} className={t.accentPrimary} />
                  <span>How many hours do you want to study today?</span>
                </label>
                <input 
                  type="number" 
                  placeholder="e.g., 3" 
                  value={studySetup.hours}
                  onChange={(e) => setStudySetup({...studySetup, hours: e.target.value})}
                  className={`w-full ${t.input} border-2 rounded-2xl px-6 py-4 focus:border-purple-500 focus:outline-none transition-all text-lg backdrop-blur-xl`}
                />
              </div>
              <p className={`text-sm ${t.textSecondary} italic`}>
                Recommended: 2-4 hours with breaks
              </p>
            </div>
          </div>
        )}

        {onboardingStep === 2 && (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className={`text-4xl font-bold mb-3 bg-gradient-to-r ${t.gradient} bg-clip-text text-transparent`}>
                Study Subjects
              </h2>
              <p className={`text-lg ${t.textSecondary}`}>
                How many subjects will you cover?
              </p>
            </div>
            <div className="space-y-4">
              <div>
                <label className={`${t.text} text-sm mb-2 block font-semibold flex items-center space-x-2`}>
                  <BookOpen size={16} className={t.accentSecondary} />
                  <span>Number of subjects</span>
                </label>
                <input 
                  type="number" 
                  placeholder="e.g., 2" 
                  value={studySetup.subjects}
                  onChange={(e) => setStudySetup({...studySetup, subjects: e.target.value})}
                  className={`w-full ${t.input} border-2 rounded-2xl px-6 py-4 focus:border-purple-500 focus:outline-none transition-all text-lg backdrop-blur-xl`}
                />
              </div>
            </div>
          </div>
        )}

        {onboardingStep === 3 && (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className={`text-4xl font-bold mb-3 bg-gradient-to-r ${t.gradient} bg-clip-text text-transparent`}>
                Upload Your Materials
              </h2>
              <p className={`text-lg ${t.textSecondary}`}>
                Add documents or type your topics
              </p>
            </div>

            <div 
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onClick={() => document.getElementById('file-upload').click()}
              className={`border-2 border-dashed ${isDragging ? 'border-purple-500 bg-purple-500/10' : t.cardBorder} rounded-2xl p-12 text-center ${t.cardHover} transition-all cursor-pointer backdrop-blur-xl`}
            >
              <input 
                id="file-upload"
                type="file"
                multiple
                accept=".pdf,.docx,.txt,.doc"
                onChange={handleFileUpload}
                className="hidden"
              />
              <Upload size={48} className={`mx-auto mb-4 ${isDragging ? 'text-purple-500' : t.accentPrimary}`} />
              <p className={`${t.text} font-semibold mb-2`}>
                {isDragging ? 'Release to upload' : 'Drop files here or click to browse'}
              </p>
              <p className={`text-sm ${t.textSecondary}`}>
                PDF, DOCX, TXT files supported
              </p>
            </div>

            {studySetup.files.length > 0 && (
              <div className="space-y-2">
                <p className={`text-sm font-semibold ${t.text}`}>
                  Uploaded Files ({studySetup.files.length})
                </p>
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {studySetup.files.map((file, index) => (
                    <div 
                      key={index} 
                      className={`flex items-center justify-between ${t.cardBg} backdrop-blur-xl rounded-xl px-4 py-3 border ${t.cardBorder}`}
                    >
                      <div className="flex items-center space-x-3">
                        <FileText size={20} className={t.accentPrimary} />
                        <div>
                          <p className={`text-sm font-medium ${t.text}`}>{file.name}</p>
                          <p className={`text-xs ${t.textSecondary}`}>
                            {(file.size / 1024).toFixed(2)} KB
                          </p>
                        </div>
                      </div>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          removeFile(index);
                        }}
                        className={`${t.textSecondary} hover:text-red-500 transition-all`}
                      >
                        <XCircle size={20} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div>
              <label className={`${t.text} text-sm mb-2 block font-semibold`}>
                Or type your topics:
              </label>
              <textarea 
                placeholder="e.g., Photosynthesis, Cell Biology, Genetics..."
                rows="4"
                value={studySetup.topics}
                onChange={(e) => setStudySetup({...studySetup, topics: e.target.value})}
                className={`w-full ${t.input} border-2 rounded-2xl px-6 py-4 focus:border-purple-500 focus:outline-none transition-all backdrop-blur-xl`}
              />
            </div>
          </div>
        )}

        <div className="flex items-center justify-between mt-8">
          <div className="flex space-x-2">
            {[1, 2, 3].map(step => (
              <div 
                key={step}
                className={`h-2 rounded-full transition-all ${
                  step === onboardingStep 
                    ? `w-8 bg-gradient-to-r ${t.gradient}` 
                    : `w-2 ${t.cardBorder} border-2`
                }`}
              />
            ))}
          </div>
          <button
            onClick={handleOnboardingNext}
            disabled={loading}
            className={`bg-gradient-to-r ${t.gradient} hover:${t.gradientHover} text-white px-8 py-3 rounded-2xl font-bold transition-all transform hover:scale-105 ${t.glow} shadow-xl disabled:opacity-50`}
          >
            {loading ? 'Processing...' : onboardingStep === 3 ? 'Start Learning' : 'Next'}
          </button>
        </div>
      </div>
    </div>
  );

  const resetStats = async () => {
    if (window.confirm('Are you sure you want to reset all your statistics? This cannot be undone.')) {
      try {
        const response = await fetch(`${API_URL}/stats/reset`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' }
        });
        const data = await response.json();
        if (data.success) {
          setStudyStats(data.stats);
          localStorage.removeItem('studyStats');
          alert('Statistics reset successfully!');
        }
      } catch (error) {
        console.error('Error resetting stats:', error);
      }
    }
  };

  const renderDashboard = () => (
    <div className="space-y-6">
      <div className={`${t.cardBg} backdrop-blur-3xl rounded-3xl p-8 border-2 ${t.cardBorder} ${t.glow} shadow-xl`}>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className={`text-4xl font-bold mb-2 bg-gradient-to-r ${t.gradient} bg-clip-text text-transparent`}>
              Your Neural Learning Hub
            </h2>
            <p className={`${t.textSecondary} text-lg`}>
              Quantum-accelerated learning powered by adaptive AI
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <div className={`flex items-center space-x-2 ${t.cardBg} backdrop-blur-xl px-4 py-2 rounded-xl border ${statsUpdated ? 'border-green-500' : t.cardBorder} transition-all`}>
              <div className={`w-2 h-2 ${statsUpdated ? 'bg-green-500 scale-125' : 'bg-green-500'} rounded-full animate-pulse transition-all`}></div>
              <span className={`text-xs ${statsUpdated ? 'text-green-500 font-semibold' : t.textSecondary}`}>
                {statsUpdated ? 'Updated!' : 'Live'}
              </span>
            </div>
            <button
              onClick={resetStats}
              className={`${t.cardBg} backdrop-blur-xl px-4 py-2 rounded-xl border ${t.cardBorder} ${t.cardHover} transition-all text-xs ${t.textSecondary} hover:text-red-500`}
            >
              Reset Stats
            </button>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <button 
            onClick={() => setActiveTab('flashcards')}
            className={`bg-gradient-to-r ${t.gradient} hover:${t.gradientHover} text-white px-8 py-4 rounded-2xl font-bold transition-all transform hover:scale-105 ${t.glow} shadow-xl`}
          >
            Start Studying
          </button>
          <div className={`${t.cardBg} backdrop-blur-xl px-6 py-4 rounded-2xl border ${t.cardBorder} flex items-center space-x-4`}>
            <button 
              onClick={() => setTimerActive(!timerActive)} 
              className={t.accentPrimary}
            >
              {timerActive ? <Pause size={24} /> : <Play size={24} />}
            </button>
            <span className={`text-2xl font-mono font-bold ${t.text}`}>
              {String(timerMinutes).padStart(2, '0')}:{String(timerSeconds).padStart(2, '0')}
            </span>
            <span className={`text-sm ${t.textSecondary}`}>
              {isBreak ? 'Break' : 'Study'}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className={`${t.cardBg} backdrop-blur-3xl rounded-2xl p-6 border-2 ${t.cardBorder} ${t.cardHover} transition-all ${t.glow} shadow-lg`}>
          <div className="flex items-center justify-between mb-4">
            <div className={`w-14 h-14 bg-gradient-to-br ${t.gradient} rounded-2xl flex items-center justify-center ${t.glow} shadow-xl`}>
              <Zap className="text-white" size={28} />
            </div>
            <span className={`text-3xl font-bold ${t.text}`}>{studyStats.cardsMastered}</span>
          </div>
          <p className={t.textSecondary}>Cards Mastered</p>
          <p className={`text-xs ${t.textSecondary} mt-1`}>
            {studyStats.totalCards > 0 ? `${Math.round((studyStats.cardsMastered / studyStats.totalCards) * 100)}% completion` : 'Start studying!'}
          </p>
        </div>

        <div className={`${t.cardBg} backdrop-blur-3xl rounded-2xl p-6 border-2 ${t.cardBorder} ${t.cardHover} transition-all ${t.glow} shadow-lg`}>
          <div className="flex items-center justify-between mb-4">
            <div className={`w-14 h-14 bg-gradient-to-br ${t.gradient} rounded-2xl flex items-center justify-center ${t.glow} shadow-xl`}>
              <Brain className="text-white" size={28} />
            </div>
            <span className={`text-3xl font-bold ${t.text}`}>{studyStats.quizAverage}%</span>
          </div>
          <p className={t.textSecondary}>Quiz Average</p>
          <p className={`text-xs ${t.textSecondary} mt-1`}>
            {studyStats.totalAnswers > 0 ? `${studyStats.correctAnswers}/${studyStats.totalAnswers} correct` : 'No quizzes yet'}
          </p>
        </div>

        <div className={`${t.cardBg} backdrop-blur-3xl rounded-2xl p-6 border-2 ${t.cardBorder} ${t.cardHover} transition-all ${t.glow} shadow-lg`}>
          <div className="flex items-center justify-between mb-4">
            <div className={`w-14 h-14 bg-gradient-to-br ${t.gradient} rounded-2xl flex items-center justify-center ${t.glow} shadow-xl`}>
              <BarChart3 className="text-white" size={28} />
            </div>
            <span className={`text-3xl font-bold ${t.text}`}>{studyStats.studyTime.toFixed(1)}h</span>
          </div>
          <p className={t.textSecondary}>Study Time</p>
          <p className={`text-xs ${t.textSecondary} mt-1`}>
            {studyStats.sessionsCompleted} sessions completed
          </p>
        </div>

        <div className={`${t.cardBg} backdrop-blur-3xl rounded-2xl p-6 border-2 ${t.cardBorder} ${t.cardHover} transition-all ${t.glow} shadow-lg`}>
          <div className="flex items-center justify-between mb-4">
            <div className={`w-14 h-14 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center ${t.glow} shadow-xl`}>
              <Sparkles className="text-white" size={28} />
            </div>
            <span className={`text-3xl font-bold ${t.text}`}>{studyStats.streak}</span>
          </div>
          <p className={t.textSecondary}>Day Streak</p>
          <p className={`text-xs ${t.textSecondary} mt-1`}>
            {studyStats.streak > 0 ? `Keep it up! 🔥` : 'Start your streak!'}
          </p>
        </div>
      </div>

      {/* Quick Stats Summary */}
      {studyStats.totalAnswers > 0 && (
        <div className={`${t.cardBg} backdrop-blur-3xl rounded-2xl p-6 border-2 ${t.cardBorder} ${t.glow} shadow-xl`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className={`w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center`}>
                <Check className="text-white" size={24} />
              </div>
              <div>
                <p className={`text-sm ${t.textSecondary}`}>Recent Activity</p>
                <p className={`text-lg font-bold ${t.text}`}>
                  {studyStats.correctAnswers} correct out of {studyStats.totalAnswers} answers
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className={`text-sm ${t.textSecondary}`}>Last Study</p>
              <p className={`text-lg font-bold ${t.text}`}>
                {studyStats.lastStudyDate ? new Date(studyStats.lastStudyDate).toLocaleDateString() : 'Never'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Today's Progress */}
      <div className={`${t.cardBg} backdrop-blur-3xl rounded-3xl p-8 border-2 ${t.cardBorder} ${t.glow} shadow-xl`}>
        <div className="flex items-center space-x-3 mb-6">
          <BarChart3 className={t.accentPrimary} size={24} />
          <h3 className={`text-2xl font-bold ${t.text}`}>Today's Progress</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className={`text-sm ${t.textSecondary}`}>Accuracy Rate</span>
              <span className={`text-sm font-bold ${t.text}`}>
                {studyStats.totalAnswers > 0 ? `${studyStats.quizAverage}%` : '0%'}
              </span>
            </div>
            <div className={`w-full h-2 ${t.cardBorder} border rounded-full overflow-hidden`}>
              <div 
                className={`h-full bg-gradient-to-r ${t.gradient} transition-all duration-500`}
                style={{ width: `${studyStats.quizAverage}%` }}
              />
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className={`text-sm ${t.textSecondary}`}>Cards Progress</span>
              <span className={`text-sm font-bold ${t.text}`}>
                {studyStats.cardsMastered}/{studyStats.totalCards || 0}
              </span>
            </div>
            <div className={`w-full h-2 ${t.cardBorder} border rounded-full overflow-hidden`}>
              <div 
                className={`h-full bg-gradient-to-r from-green-500 to-emerald-500 transition-all duration-500`}
                style={{ width: `${studyStats.totalCards > 0 ? (studyStats.cardsMastered / studyStats.totalCards) * 100 : 0}%` }}
              />
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className={`text-sm ${t.textSecondary}`}>Study Goal</span>
              <span className={`text-sm font-bold ${t.text}`}>
                {studyStats.studyTime.toFixed(1)}/{studySetup.hours || 2}h
              </span>
            </div>
            <div className={`w-full h-2 ${t.cardBorder} border rounded-full overflow-hidden`}>
              <div 
                className={`h-full bg-gradient-to-r from-orange-500 to-red-500 transition-all duration-500`}
                style={{ width: `${Math.min((studyStats.studyTime / (studySetup.hours || 2)) * 100, 100)}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {folders.length > 0 && (
        <div className={`${t.cardBg} backdrop-blur-3xl rounded-3xl p-8 border-2 ${t.cardBorder} ${t.glow} shadow-xl`}>
          <div className="flex items-center space-x-3 mb-6">
            <Sparkles className={t.accentPrimary} size={24} />
            <h3 className={`text-2xl font-bold ${t.text}`}>Active Learning Sessions</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {folders.map(folder => (
              <div 
                key={folder.id} 
                className={`${t.cardBg} backdrop-blur-xl rounded-2xl p-6 border ${t.cardBorder} ${t.cardHover} transition-all cursor-pointer`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 bg-gradient-to-br ${t.gradient} rounded-xl flex items-center justify-center`}>
                      <Folder size={20} className="text-white" />
                    </div>
                    <div>
                      <p className={`font-semibold ${t.text}`}>{folder.name}</p>
                      <p className={`text-sm ${t.textSecondary}`}>{folder.sets} memory sets</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const renderFlashcards = () => {
    const card = currentFlashcards[currentCardIndex];
    return (
      <div className={`${t.cardBg} backdrop-blur-3xl rounded-3xl p-8 border-2 ${t.cardBorder} ${t.glow} shadow-xl`}>
        <div className="flex items-center justify-between mb-6">
          <h2 className={`text-3xl font-bold ${t.text}`}>Flashcards</h2>
          <span className={`${t.textSecondary} text-lg`}>
            {currentCardIndex + 1} / {currentFlashcards.length}
          </span>
        </div>

        <div className={`${t.cardBg} backdrop-blur-xl rounded-2xl p-12 border-2 ${t.cardBorder} min-h-[400px] flex flex-col justify-center`}>
          <h3 className={`text-2xl font-bold ${t.text} mb-8 text-center`}>
            {card.question}
          </h3>

          <div className="space-y-4">
            {card.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerSelect(index)}
                disabled={showAnswer}
                className={`w-full p-6 rounded-2xl border-2 transition-all text-left ${
                  showAnswer && index === card.correctAnswer
                    ? 'bg-green-500/20 border-green-500'
                    : showAnswer && selectedAnswer === index && index !== card.correctAnswer
                    ? 'bg-red-500/20 border-red-500'
                    : selectedAnswer === index
                    ? `border-purple-500 ${t.cardBg}`
                    : `${t.cardBorder} ${t.cardBg} ${t.cardHover}`
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <span className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold ${
                      showAnswer && index === card.correctAnswer 
                        ? 'bg-green-500 text-white' 
                        : showAnswer && selectedAnswer === index && index !== card.correctAnswer 
                        ? 'bg-red-500 text-white' 
                        : `${t.cardBorder} border ${t.text}`
                    }`}>
                      {String.fromCharCode(65 + index)}
                    </span>
                    <span className={t.text}>{option}</span>
                  </div>
                  {showAnswer && index === card.correctAnswer && (
                    <Check className="text-green-500" size={24} />
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between mt-6">
          <button
            onClick={previousCard}
            disabled={currentCardIndex === 0}
            className={`flex items-center space-x-2 px-6 py-3 rounded-2xl ${t.cardBg} border ${t.cardBorder} ${t.cardHover} transition-all disabled:opacity-30`}
          >
            <ChevronLeft size={20} />
            <span className={t.text}>Previous</span>
          </button>

          {showAnswer && (
            <div className="flex space-x-3">
              <button
                onClick={markCardDifficult}
                className="px-6 py-3 rounded-2xl bg-red-500/20 border-2 border-red-500 text-red-500 hover:bg-red-500/30 transition-all"
              >
                Mark Difficult
              </button>
              <button
                onClick={markCardMastered}
                className="px-6 py-3 rounded-2xl bg-green-500/20 border-2 border-green-500 text-green-500 hover:bg-green-500/30 transition-all"
              >
                Mastered
              </button>
            </div>
          )}

          <button
            onClick={nextCard}
            disabled={currentCardIndex === currentFlashcards.length - 1}
            className={`flex items-center space-x-2 px-6 py-3 rounded-2xl ${t.cardBg} border ${t.cardBorder} ${t.cardHover} transition-all disabled:opacity-30`}
          >
            <span className={t.text}>Next</span>
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    );
  };

  const renderContent = () => {
    switch(activeTab) {
      case 'dashboard':
        return renderDashboard();
      case 'flashcards':
        return renderFlashcards();
      default:
        return (
          <div className={`${t.cardBg} backdrop-blur-3xl rounded-3xl p-8 border-2 ${t.cardBorder} ${t.glow} shadow-xl`}>
            <h2 className={`text-3xl font-bold ${t.text} mb-4`}>
              {tabs.find(tab => tab.id === activeTab)?.name}
            </h2>
            <p className={t.textSecondary}>
              This feature will be available soon with backend integration.
            </p>
          </div>
        );
    }
  };

  if (showOnboarding) {
    return renderOnboarding();
  }

  return (
    <div className={`flex h-screen ${t.bg} ${t.text} overflow-hidden`}>
      <div className={`${sidebarOpen ? 'w-80' : 'w-0'} transition-all duration-500 ${t.sidebar} backdrop-blur-3xl border-r-2 ${t.sidebarBorder} flex flex-col overflow-hidden`}>
        <div className={`p-6 border-b-2 ${t.sidebarBorder}`}>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <div className={`w-12 h-12 bg-gradient-to-br ${t.gradient} rounded-2xl flex items-center justify-center ${t.glow} shadow-xl transform rotate-12`}>
                <Brain size={28} className="text-white transform -rotate-12" />
              </div>
              <span className={`text-2xl font-bold bg-gradient-to-r ${t.gradient} bg-clip-text text-transparent`}>
                Acestudy
              </span>
            </div>
          </div>
          <button className={`w-full bg-gradient-to-r ${t.gradient} hover:${t.gradientHover} text-white px-6 py-4 rounded-2xl font-bold transition-all flex items-center justify-center space-x-2 ${t.glow} shadow-xl transform hover:scale-105`}>
            <Plus size={22} />
            <span>New Neural Session</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-6 space-y-2">
          {tabs.map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center space-x-3 px-5 py-4 rounded-2xl transition-all ${
                  activeTab === tab.id
                    ? `${t.activeTab} border-2 ${t.text} ${t.glow} shadow-lg`
                    : `${t.textSecondary} hover:${t.cardBg} backdrop-blur-xl`
                }`}
              >
                <Icon size={22} />
                <span className="font-semibold">{tab.name}</span>
              </button>
            );
          })}
        </div>

        <div className={`px-4 py-6 border-t-2 ${t.sidebarBorder}`}>
          <div className="flex items-center justify-between px-4 mb-4">
            <span className={`text-xs font-bold ${t.textSecondary} uppercase tracking-wider`}>
              Memory Vaults
            </span>
            <button className={`${t.accentPrimary} hover:opacity-70 transition-all`}>
              <Plus size={18} />
            </button>
          </div>
          <div className="space-y-2">
            {folders.map(folder => (
              <button
                key={folder.id}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl ${t.textSecondary} hover:${t.cardBg} backdrop-blur-xl transition-all`}
              >
                <div className="flex items-center space-x-2">
                  <Folder size={18} />
                  <span className="text-sm font-medium">{folder.name}</span>
                </div>
                <span className={`text-xs ${t.cardBg} backdrop-blur-xl px-3 py-1 rounded-full border ${t.cardBorder}`}>
                  {folder.sets}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className={`p-4 border-t-2 ${t.sidebarBorder}`}>
          <div className={`flex items-center space-x-3 px-4 py-3 rounded-2xl hover:${t.cardBg} backdrop-blur-xl transition-all cursor-pointer`}>
            <div className={`w-10 h-10 bg-gradient-to-br ${t.gradient} rounded-xl flex items-center justify-center ${t.glow} shadow-lg`}>
              <User size={20} className="text-white" />
            </div>
            <div className="flex-1">
              <p className={`text-sm font-semibold ${t.text}`}>Neural User</p>
              <p className={`text-xs ${t.textSecondary}`}>Quantum Tier</p>
            </div>
            <Settings size={20} className={t.textSecondary} />
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col overflow-hidden">
        <div className={`${t.sidebar} backdrop-blur-3xl border-b-2 ${t.sidebarBorder} px-8 py-5 flex items-center justify-between ${t.glow}`}>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className={`${t.textSecondary} hover:${t.text} transition-all`}
          >
            {sidebarOpen ? <X size={26} /> : <Menu size={26} />}
          </button>

          <div className="flex items-center space-x-4">
            <div className={`${t.cardBg} backdrop-blur-xl px-6 py-3 rounded-2xl border ${t.cardBorder}`}>
              <span className={`text-sm ${t.textSecondary}`}>Streak Multiplier: </span>
              <span className={`text-sm font-bold ${t.accentPrimary}`}>{studyStats.streak}x 🔥</span>
            </div>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`${t.cardBg} backdrop-blur-xl p-3 rounded-2xl border ${t.cardBorder} hover:${t.cardHover} transition-all`}
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-8">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default AcestudyApp;
