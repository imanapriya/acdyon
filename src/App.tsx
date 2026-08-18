import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductProof } from './components/ProductProof';
import { MotionDetail } from './components/MotionDetail';
import { Architecture } from './components/Architecture';
import { EasterEggModal } from './components/EasterEggModal';
import { AuthModal } from './components/AuthModal';
import { Footer } from './components/Footer';

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('light');
  const [isEasterEggOpen, setIsEasterEggOpen] = useState<boolean>(false);
  const [isAuthOpen, setIsAuthOpen] = useState<boolean>(false);
  
  // Persistent Auth State
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    return localStorage.getItem('vigil-user-logged-in') === 'true';
  });
  const [userEmail, setUserEmail] = useState<string>(() => {
    return localStorage.getItem('vigil-user-email') || '';
  });

  // Persist theme selection
  useEffect(() => {
    const savedTheme = localStorage.getItem('vigil-theme') as 'dark' | 'light';
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.setAttribute('data-theme', savedTheme);
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    localStorage.setItem('vigil-theme', nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
  };

  const handleLoginSuccess = (email: string) => {
    const activeEmail = email || 'engineering@team.com';
    setIsLoggedIn(true);
    setUserEmail(activeEmail);
    localStorage.setItem('vigil-user-logged-in', 'true');
    localStorage.setItem('vigil-user-email', activeEmail);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserEmail('');
    localStorage.removeItem('vigil-user-logged-in');
    localStorage.removeItem('vigil-user-email');
  };

  // Keyboard Easter Egg listener for "vigil"
  useEffect(() => {
    let keySequence = '';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName)) return;

      const char = e.key.toLowerCase();
      if (char.length === 1 && /[a-z]/.test(char)) {
        keySequence = (keySequence + char).slice(-5);
        if (keySequence === 'vigil') {
          setIsEasterEggOpen(true);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="app-main-wrapper">
      <Navbar 
        theme={theme} 
        toggleTheme={toggleTheme} 
        onOpenConsole={() => setIsEasterEggOpen(true)}
        onOpenAuth={() => setIsAuthOpen(true)}
        isLoggedIn={isLoggedIn}
        userEmail={userEmail}
        onLogout={handleLogout}
      />
      <main>
        <Hero onOpenAuth={() => setIsAuthOpen(true)} />
        <ProductProof />
        <MotionDetail />
        <Architecture />
      </main>
      <Footer />

      <EasterEggModal 
        isOpen={isEasterEggOpen} 
        onClose={() => setIsEasterEggOpen(false)} 
      />

      <AuthModal 
        isOpen={isAuthOpen} 
        onClose={() => setIsAuthOpen(false)} 
        onLoginSuccess={handleLoginSuccess}
      />
    </div>
  );
}

export default App;
