import React from 'react';
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext.jsx';
import { LanguageProvider } from './contexts/LanguageContext.jsx';
import { MediBotContextProvider } from './contexts/MediBotContextProvider.jsx';
import { Toaster } from '@/components/ui/sonner';
import ScrollToTop from './components/ScrollToTop.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

// Pages
import HomePage from './pages/HomePage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import AssessmentPage from './pages/AssessmentPage.jsx';
import ResultsPage from './pages/ResultsPage.jsx';
import RecommendationsPage from './pages/RecommendationsPage.jsx';
import DetailedReportPage from './pages/DetailedReportPage.jsx';
import MedicalHistoryPage from './pages/MedicalHistoryPage.jsx';
import EmergencyModePage from './pages/EmergencyModePage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import FamilyProfilesPage from './pages/FamilyProfilesPage.jsx';
import HospitalFinderPage from './pages/HospitalFinderPage.jsx';
import DoctorVisitPreparationPage from './pages/DoctorVisitPreparationPage.jsx';
import WhatIfSimulationPage from './pages/WhatIfSimulationPage.jsx';
import HealthAnalyticsDashboard from './pages/HealthAnalyticsDashboard.jsx';

import FloatingChat from './components/FloatingChat.jsx';

const AppContent = () => {
  const { isAuthenticated } = useAuth();
  
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/about" element={<AboutPage />} />
        
        <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
        <Route path="/assessment" element={<ProtectedRoute><AssessmentPage /></ProtectedRoute>} />
        <Route path="/results/:assessmentId" element={<ProtectedRoute><ResultsPage /></ProtectedRoute>} />
        <Route path="/recommendations/:assessmentId" element={<ProtectedRoute><RecommendationsPage /></ProtectedRoute>} />
        <Route path="/detailed-report/:assessmentId" element={<ProtectedRoute><DetailedReportPage /></ProtectedRoute>} />
        <Route path="/medical-history" element={<ProtectedRoute><MedicalHistoryPage /></ProtectedRoute>} />
        <Route path="/emergency" element={<ProtectedRoute><EmergencyModePage /></ProtectedRoute>} />
        
        <Route path="/family-profiles" element={<ProtectedRoute><FamilyProfilesPage /></ProtectedRoute>} />
        <Route path="/hospital-finder" element={<ProtectedRoute><HospitalFinderPage /></ProtectedRoute>} />
        <Route path="/doctor-visit-prep" element={<ProtectedRoute><DoctorVisitPreparationPage /></ProtectedRoute>} />
        <Route path="/what-if-simulation" element={<ProtectedRoute><WhatIfSimulationPage /></ProtectedRoute>} />
        <Route path="/health-analytics" element={<ProtectedRoute><HealthAnalyticsDashboard /></ProtectedRoute>} />
        
        <Route path="*" element={<HomePage />} />
      </Routes>
      
      {isAuthenticated && <FloatingChat />}
      <Toaster />
    </>
  );
};

function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <MediBotContextProvider>
          <Router>
            <AppContent />
          </Router>
        </MediBotContextProvider>
      </AuthProvider>
    </LanguageProvider>
  );
}

export default App;