import React, { useState } from 'react';
import Dashboard from './pages/Dashboard';
import WorkoutPlayer from './pages/WorkoutPlayer';
import LoginScreen from './pages/LoginScreen';
import ToolsPage from './pages/ToolsPage';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import { Languages, Moon, Sun } from 'lucide-react';

const TopControls = () => {
  const { language, setLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="fixed top-4 right-4 z-50 flex items-center gap-2">
      <button 
        onClick={() => setLanguage(language === 'en' ? 'fr' : 'en')}
        className="bg-gym-card/80 backdrop-blur border border-gym-border p-2 rounded-full text-gym-text shadow-lg flex items-center gap-2 px-4 hover:bg-gym-hover transition"
      >
        <Languages size={18} className="text-gym-primary" />
        <span className="font-bold text-sm uppercase">{language}</span>
      </button>

      <button 
        onClick={toggleTheme}
        className="bg-gym-card/80 backdrop-blur border border-gym-border p-2 rounded-full text-gym-text shadow-lg flex items-center justify-center hover:bg-gym-hover transition w-10 h-10"
      >
        {theme === 'dark' ? <Moon size={18} /> : <Sun size={18} className="text-orange-500" />}
      </button>
    </div>
  );
};

const Main: React.FC = () => {
  const [activeWorkoutId, setActiveWorkoutId] = useState<string | null>(null);
  const [showTools, setShowTools] = useState(false);
  
  const { program } = useLanguage();
  const { isAuthenticated } = useAuth();

  // Show Login Screen if not authenticated
  if (!isAuthenticated) {
    return (
        <>
            <TopControls />
            <LoginScreen />
        </>
    );
  }

  const startWorkout = (sessionId: string) => {
    setActiveWorkoutId(sessionId);
    setShowTools(false);
  };

  const exitWorkout = () => {
    setActiveWorkoutId(null);
  };

  // Find the active workout object from the ID (using the localized program from context)
  const activeWorkoutSession = activeWorkoutId 
    ? program.schedule.find(day => day.workoutSessionId === activeWorkoutId)?.workoutSession 
    : null;

  return (
    <div className="antialiased text-gym-text selection:bg-gym-primary selection:text-black min-h-screen bg-gym-bg relative transition-colors duration-300">
      <TopControls />

      {activeWorkoutSession ? (
        <WorkoutPlayer 
            workout={activeWorkoutSession} 
            onExit={exitWorkout} 
        />
      ) : showTools ? (
        <ToolsPage onBack={() => setShowTools(false)} />
      ) : (
        <Dashboard 
            program={program} 
            onStartWorkout={startWorkout} 
            onOpenTools={() => setShowTools(true)}
        />
      )}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <LanguageProvider>
          <Main />
        </LanguageProvider>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;