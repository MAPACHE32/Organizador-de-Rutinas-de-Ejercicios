import React, { useState } from 'react';
import LoginScreen from './LoginScreen';
import RegisterScreen from './RegisterScreen';

interface AuthContainerProps {
  onAuthSuccess: () => void;
}

export default function AuthContainer({ onAuthSuccess }: AuthContainerProps) {
  const [isLogin, setIsLogin] = useState(true);

  const handleSwitchToRegister = () => setIsLogin(false);
  const handleSwitchToLogin = () => setIsLogin(true);

  if (isLogin) {
    return (
      <LoginScreen
        onLoginSuccess={onAuthSuccess}
        onSwitchToRegister={handleSwitchToRegister}
      />
    );
  }

  return (
    <RegisterScreen
      onRegisterSuccess={onAuthSuccess}
      onSwitchToLogin={handleSwitchToLogin}
    />
  );
}
