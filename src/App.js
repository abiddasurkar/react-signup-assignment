import React, { useState } from 'react';
import Login from './components/auth/Login';
import SignUp from './components/auth/SignUp';
import './styles/index.css';

const App = () => {
  const [currentView, setCurrentView] = useState('login');

  const handleSwitchToSignUp = () => {
    setCurrentView('signup');
  };

  const handleSwitchToLogin = () => {
    setCurrentView('login');
  };

  return (
    <div className="font-sans">
      {currentView === 'login' ? (
        <Login onSwitchToSignUp={handleSwitchToSignUp} />
      ) : (
        <SignUp onSwitchToLogin={handleSwitchToLogin} />
      )}
    </div>
  );
};

export default App;