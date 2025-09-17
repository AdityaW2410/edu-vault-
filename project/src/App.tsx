import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import OnboardingPage from './pages/OnboardingPage';
import StudentDashboard from './pages/StudentDashboard';
import ActivityTracker from './pages/ActivityTracker';
import FacultyPanel from './pages/FacultyPanel';
import Portfolio from './pages/Portfolio';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';
import Navbar from './components/Navbar';
import MobileNav from './components/MobileNav';

export type UserRole = 'student' | 'faculty' | 'admin' | null;

function App() {
  const [user, setUser] = useState<{role: UserRole, name: string} | null>(null);
  const [showOnboarding, setShowOnboarding] = useState(false);

  const handleLogin = (role: UserRole, name: string) => {
    setUser({ role, name });
    if (role === 'student') {
      setShowOnboarding(true);
    }
  };

  const handleOnboardingComplete = () => {
    setShowOnboarding(false);
  };

  if (!user) {
    return <LoginPage onLogin={handleLogin} />;
  }

  if (showOnboarding) {
    return <OnboardingPage onComplete={handleOnboardingComplete} />;
  }

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <div className="hidden md:block">
          <Navbar user={user} onLogout={() => setUser(null)} />
        </div>
        
        <div className="md:ml-64">
          <div className="pb-16 md:pb-0">
            <Routes>
              <Route path="/" element={
                user.role === 'student' ? <Navigate to="/dashboard" /> :
                user.role === 'faculty' ? <Navigate to="/faculty" /> :
                <Navigate to="/analytics" />
              } />
              <Route path="/dashboard" element={<StudentDashboard />} />
              <Route path="/activities" element={<ActivityTracker />} />
              <Route path="/faculty" element={<FacultyPanel />} />
              <Route path="/portfolio" element={<Portfolio />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </div>
        </div>

        <div className="md:hidden">
          <MobileNav userRole={user.role} />
        </div>
      </div>
    </Router>
  );
}

export default App;