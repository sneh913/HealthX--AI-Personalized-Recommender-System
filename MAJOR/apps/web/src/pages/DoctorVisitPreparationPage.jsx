import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { FileText, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { jsPDF } from 'jspdf';

const DoctorVisitPreparationPage = () => {
  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(22);
    doc.setTextColor(30, 60, 100);
    doc.text('Doctor Visit Preparation Report', 20, 20);
    
    doc.setFontSize(12);
    doc.setTextColor(50, 50, 50);
    doc.text('Date: ' + new Date().toLocaleDateString(), 20, 30);
    
    doc.setFontSize(16);
    doc.setTextColor(0, 0, 0);
    doc.text('Key Concerns to Discuss:', 20, 50);
    
    doc.setFontSize(12);
    doc.text('1. Recent onset of severe symptoms (specify duration).', 25, 60);
    doc.text('2. How does my current condition interact with my medical history?', 25, 70);
    doc.text('3. Are there specific tests or screenings I need?', 25, 80);
    doc.text('4. What lifestyle modifications should I prioritize?', 25, 90);
    
    doc.save('Doctor_Visit_Prep_HealthX.pdf');
  };

  return (
    <>
      <Helmet><title>Doctor Visit Prep - HealthX</title></Helmet>
      <div className="min-h-screen flex flex-col bg-lighter-bg">
        <Header />
        <main className="flex-1 py-12 max-w-4xl mx-auto w-full px-4">
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
            <div className="flex justify-between items-start mb-8">
              <h1 className="text-3xl font-bold text-gray-900 tracking-tight flex items-center gap-3">
                <FileText className="w-8 h-8 text-primary" /> Doctor Visit Prep
              </h1>
              <Button onClick={downloadPDF} className="bg-primary text-white gap-2">
                <Download className="w-4 h-4" /> Download PDF
              </Button>
            </div>

            <div className="prose max-w-none text-gray-700">
              <p>Preparing for your appointment helps you and your doctor make the most of your time. Based on your recent assessment, here are suggested topics to cover.</p>
              
              <h3 className="text-xl font-bold text-gray-900 mt-6 mb-3">Suggested Questions to Ask</h3>
              <ul className="space-y-2 list-disc pl-5">
                <li>What is the most likely cause of my current symptoms?</li>
                <li>How does my medical history impact my current risk level?</li>
                <li>Are there any specific activities or foods I should avoid immediately?</li>
                <li>What warning signs should prompt me to seek emergency care?</li>
              </ul>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default DoctorVisitPreparationPage;