import React from 'react';
import './config/firebase';   // 👈 VERY IMPORTANT (ADD THIS)
import AppNavigator from './navigation/AppNavigator';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';

console.log("APP STARTED");  // 👈 ADD THIS

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppNavigator />
      </AuthProvider>
    </ThemeProvider>
  );
}