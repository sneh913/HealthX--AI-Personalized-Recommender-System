import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { useParams, Link, useNavigate } from 'react-router-dom';
import pb from '@/lib/pocketbaseClient';
import { Button } from '@/components/ui/button';
import { Pill, Utensils, Shield, AlertTriangle, ArrowLeft, Download, FileText } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { toast } from 'sonner';
import jsPDF from 'jspdf';

const RecommendationsPage = () => {
  const { assessmentId } = useParams();
  const navigate = useNavigate();
  const [assessment, setAssessment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [recommendations, setRecommendations] = useState(null);

  useEffect(() => {
    const fetchAssessment = async () => {
      try {
        const record = await pb.collection('assessments').getOne(assessmentId, { $autoCancel: false });
        setAssessment(record);
        setRecommendations(generateRecommendations(record));
      } catch (error) {
        toast.error('Failed to load recommendations');
        navigate('/dashboard');
      } finally {
        setLoading(false);
      }
    };
    fetchAssessment();
  }, [assessmentId, navigate]);

  const generateRecommendations = (record) => {
    const disease = record.predicted_disease?.toLowerCase() || '';
    let medicines = [{ name: 'Multivitamin', dosage: 'Once daily', note: 'General support' }];
    let diet = ['Balanced diet', 'Stay hydrated'];
    let preventive = ['Regular exercise', 'Adequate sleep'];

    if (disease.includes('flu')) {
      medicines = [{ name: 'Paracetamol 500mg', dosage: '1-2 tablets every 6h', note: 'For fever' }];
      diet = ['Warm fluids', 'Light foods', 'Vitamin C'];
      preventive = ['Rest', 'Hydration', 'Wash hands'];
    } else if (disease.includes('heart')) {
      medicines = [{ name: 'Consult Cardiologist immediately', dosage: '-', note: 'Do not self-medicate' }];
      diet = ['Low sodium', 'Heart-healthy fats'];
      preventive = ['Monitor BP', 'Avoid stress'];
    }
    return { medicines, diet, preventive };
  };

  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(20);
    doc.text('HealthX Assessment Report', 20, 20);
    doc.setFontSize(12);
    doc.text(`Predicted Condition: ${assessment.predicted_disease}`, 20, 40);
    doc.text(`Risk Level: ${assessment.risk_level}`, 20, 50);
    doc.text(`Health Score: ${assessment.health_score}/100`, 20, 60);
    doc.text('Disclaimer: This is an AI generated report, consult a doctor.', 20, 80);
    doc.save(`HealthX_Report_${assessmentId}.pdf`);
    toast.success('PDF Downloaded');
  };

  if (loading || !assessment) return <div className="min-h-screen bg-gray-50"><Header /></div>;

  return (
    <>
      <Helmet><title>Recommendations - HealthX</title></Helmet>
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Header />
        <main className="flex-1 py-12 max-w-5xl mx-auto w-full px-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div>
              <Link to={`/results/${assessmentId}`} className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-primary mb-2">
                <ArrowLeft className="w-4 h-4" /> Back to results
              </Link>
              <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Personalized Plan</h1>
            </div>
            <div className="flex gap-3 w-full md:w-auto">
              <Link to={`/detailed-report/${assessmentId}`} className="flex-1 md:flex-none">
                <Button className="w-full gap-2 bg-[hsl(var(--brand-kelly))] hover:bg-[hsl(var(--brand-kelly))/90] text-white shadow-sm">
                  <FileText className="w-4 h-4" /> View Detailed Report
                </Button>
              </Link>
              <Button onClick={downloadPDF} variant="outline" className="flex-1 md:flex-none gap-2 bg-white">
                <Download className="w-4 h-4" /> PDF
              </Button>
            </div>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 mb-8 flex items-start gap-3">
            <AlertTriangle className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-yellow-900 mb-1">Medical Disclaimer</p>
              <p className="text-sm text-yellow-800">Always consult your doctor before taking any medicine. These are AI-generated suggestions.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-4"><Pill className="text-blue-500" /><h2 className="text-xl font-bold">Medicines</h2></div>
              <ul className="space-y-4">
                {recommendations.medicines.map((m, i) => (
                  <li key={i} className="p-3 bg-gray-50 rounded-lg">
                    <p className="font-bold text-gray-900">{m.name}</p>
                    <p className="text-sm text-gray-600">{m.dosage}</p>
                    <p className="text-xs text-gray-500 mt-1">{m.note}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-4"><Utensils className="text-green-500" /><h2 className="text-xl font-bold">Diet Plan</h2></div>
              <ul className="space-y-2 list-disc list-inside text-gray-700">
                {recommendations.diet.map((d, i) => <li key={i}>{d}</li>)}
              </ul>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-4"><Shield className="text-purple-500" /><h2 className="text-xl font-bold">Prevention</h2></div>
              <ul className="space-y-2 list-disc list-inside text-gray-700">
                {recommendations.preventive.map((p, i) => <li key={i}>{p}</li>)}
              </ul>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default RecommendationsPage;