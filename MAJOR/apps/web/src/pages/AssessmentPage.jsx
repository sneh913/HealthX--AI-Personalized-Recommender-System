import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import HealthAssessmentFormWizard from '@/components/HealthAssessmentFormWizard.jsx';
import { useHealthContext } from '@/contexts/MediBotContextProvider.jsx';

const AssessmentPage = () => {
  const { updateContext } = useHealthContext();

  const handleAssessmentComplete = (record, formData) => {
    updateContext({
      predictedDisease: record.predicted_disease || 'General Checkup',
      riskLevel: record.risk_level || 'LOW',
      healthScore: record.health_score || 80,
      symptoms: formData.symptoms_data,
      medicalHistory: formData.medical_records,
      userAge: formData.personal_info?.age,
      userGender: formData.personal_info?.gender,
      timestamp: new Date().toISOString()
    });
  };

  return (
    <>
      <Helmet>
        <title>Health Assessment - HealthX</title>
        <meta name="description" content="Complete your comprehensive health assessment" />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-gray-50/50">
        <Header />
        <main className="flex-1 py-8">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <HealthAssessmentFormWizard onComplete={handleAssessmentComplete} />
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default AssessmentPage;