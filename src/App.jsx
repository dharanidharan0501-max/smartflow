import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Toast } from './components/Toast';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { PatientDashboard } from './pages/PatientDashboard';
import { DoctorDashboard } from './pages/DoctorDashboard';
import { AdminDashboard } from './pages/AdminDashboard';
import { ArchitecturePage } from './pages/ArchitecturePage';
import { FutureRoadmapPage } from './pages/FutureRoadmapPage';
import { dataService } from './services/dataService';

export default function App() {
  const [currentRole, setCurrentRole] = useState('patient'); // 'patient' | 'doctor' | 'admin'
  const [activeView, setActiveView] = useState('landing'); // 'landing' | 'login' | 'dashboard' | 'architecture' | 'roadmap'
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [toast, setToast] = useState(null);

  // Auto-dismiss toast
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
  };

  const handleGetStarted = () => {
    setActiveView('login');
  };

  const handleLaunchDemo = () => {
    setCurrentRole('patient');
    setActiveView('dashboard');
    showToast('Launched SmartFlow Live Prototype!', 'info');
  };

  const handleSelectRole = (role) => {
    setCurrentRole(role);
    setActiveView('dashboard');
    showToast(`Switched to ${role.toUpperCase()} View`, 'info');
  };

  const handleLoginSuccess = (role) => {
    setCurrentRole(role);
    setActiveView('dashboard');
    showToast(`Authenticated as ${role.toUpperCase()} successfully`, 'success');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      
      {/* Top Universal Navbar */}
      <Navbar
        currentRole={currentRole}
        setCurrentRole={setCurrentRole}
        activeView={activeView}
        setActiveView={setActiveView}
        soundEnabled={soundEnabled}
        setSoundEnabled={setSoundEnabled}
        showToast={showToast}
      />

      {/* Main View Router */}
      <main className="flex-1 pb-16">
        {activeView === 'landing' && (
          <LandingPage
            onGetStarted={handleGetStarted}
            onLaunchDemo={handleLaunchDemo}
            onSelectRole={handleSelectRole}
          />
        )}

        {activeView === 'login' && (
          <LoginPage onLoginSuccess={handleLoginSuccess} />
        )}

        {activeView === 'architecture' && (
          <ArchitecturePage />
        )}

        {activeView === 'roadmap' && (
          <FutureRoadmapPage />
        )}

        {activeView === 'dashboard' && (
          <>
            {currentRole === 'patient' && (
              <PatientDashboard
                showToast={showToast}
                soundEnabled={soundEnabled}
              />
            )}

            {currentRole === 'doctor' && (
              <DoctorDashboard
                showToast={showToast}
                soundEnabled={soundEnabled}
              />
            )}

            {currentRole === 'admin' && (
              <AdminDashboard
                showToast={showToast}
              />
            )}
          </>
        )}
      </main>

      {/* Floating Toast Notification */}
      <Toast toast={toast} onClose={() => setToast(null)} />

    </div>
  );
}
