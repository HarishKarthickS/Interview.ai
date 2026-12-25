import React, { createContext, useState, useContext, useEffect } from 'react';

const OnboardingContext = createContext();

export const OnboardingProvider = ({ children }) => {
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [onboardingCompleted, setOnboardingCompleted] = useState(
    () => localStorage.getItem('onboardingCompleted') === 'true'
  );

  useEffect(() => {
    if (onboardingCompleted) return;

    const timer = setTimeout(() => setShowOnboarding(true), 1000);
    return () => clearTimeout(timer);
  }, [onboardingCompleted]);

  const startOnboarding = () => {
    setShowOnboarding(true);
  };
  
  const completeOnboarding = () => {
    setShowOnboarding(false);
    setOnboardingCompleted(true);
    localStorage.setItem('onboardingCompleted', 'true');
  };
  
  const skipOnboarding = () => {
    setShowOnboarding(false);
    setOnboardingCompleted(true);
    localStorage.setItem('onboardingCompleted', 'true');
  };
  
  const resetOnboarding = () => {
    setOnboardingCompleted(false);
    localStorage.removeItem('onboardingCompleted');
  };
  
  return (
    <OnboardingContext.Provider
      value={{
        showOnboarding,
        onboardingCompleted,
        startOnboarding,
        completeOnboarding,
        skipOnboarding,
        resetOnboarding
      }}
    >
      {children}
    </OnboardingContext.Provider>
  );
};

export const useOnboarding = () => {
  const context = useContext(OnboardingContext);
  if (!context) {
    throw new Error('useOnboarding must be used within an OnboardingProvider');
  }
  return context;
};

export default OnboardingContext; 