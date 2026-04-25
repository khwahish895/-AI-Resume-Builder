import React, { useState, useEffect } from 'react';
import { ResumeProvider, useResume } from './context/ResumeContext';
import { Navbar } from './components/Navbar';
import { Dashboard } from './components/Dashboard';
import { LandingPage } from './components/LandingPage';
import { Editor } from './components/ResumeBuilder/Editor';
import { Preview } from './components/ResumeBuilder/Preview';
import { auth } from './lib/firebase';
import { onAuthStateChanged } from 'firebase/auth';

type View = 'landing' | 'dashboard' | 'builder';

function AppContent() {
  const [view, setView] = useState<View>('landing');
  const { currentResume, setCurrentResumeById } = useResume();
  const [user, setUser] = useState(auth.currentUser);

  useEffect(() => {
    return onAuthStateChanged(auth, (user) => {
      setUser(user);
      if (user && view === 'landing') {
        setView('dashboard');
      } else if (!user) {
        setView('landing');
      }
    });
  }, [view]);

  const handleEditResume = (id: string) => {
    setCurrentResumeById(id);
    setView('builder');
  };

  const handleHome = () => {
    setView(user ? 'dashboard' : 'landing');
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar 
        isEditing={view === 'builder'} 
        onHome={handleHome} 
        resumeTitle={currentResume?.title}
      />
      
      <main className="flex-1 overflow-hidden">
        {view === 'landing' && <LandingPage onGetStarted={() => setView(user ? 'dashboard' : 'landing')} />}
        {view === 'dashboard' && <Dashboard onEdit={handleEditResume} />}
        {view === 'builder' && (
          <div className="h-[calc(100vh-64px)] flex">
            <div className="w-[450px] flex-shrink-0">
              <Editor />
            </div>
            <div className="flex-1">
              <Preview />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <ResumeProvider>
      <AppContent />
    </ResumeProvider>
  );
}
