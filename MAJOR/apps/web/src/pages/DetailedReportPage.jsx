import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { useParams, Link, useNavigate } from 'react-router-dom';
import pb from '@/lib/pocketbaseClient';
import { Button } from '@/components/ui/button';
import { Printer, ArrowLeft, AlertTriangle, PhoneCall, HeartPulse, Shield, Pill } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { toast } from 'sonner';

import ColorCodedRiskLevel from '@/components/ColorCodedRiskLevel.jsx';
import DetailedMedicineCard from '@/components/DetailedMedicineCard.jsx';
import PreventionMethodCard from '@/components/PreventionMethodCard.jsx';

export default function DetailedReportPage() {
  const { assessmentId } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState({
    assessment: null,
    medicines: [],
    prevention: null,
    lifestyle: null
  });

  useEffect(() => {
    const fetchReportData = async () => {
      try {
        // Fetch assessment with expanded relations if they exist
        const assessment = await pb.collection('assessments').getOne(assessmentId, { 
          expand: 'recommended_medicines,recommended_prevention_strategies',
          $autoCancel: false 
        });

        const diseaseName = assessment.predicted_disease;
        
        // Fetch related data manually if relations aren't populated
        let medicines = assessment.expand?.recommended_medicines || [];
        let prevention = assessment.expand?.recommended_prevention_strategies?.[0] || null;
        let lifestyle = null;

        if (diseaseName && diseaseName !== 'Unknown') {
          if (medicines.length === 0) {
            try {
              const meds = await pb.collection('medicines').getFullList({
                filter: `indications ~ "${diseaseName}"`,
                $autoCancel: false
              });
              medicines = meds.slice(0, 5); // Limit to 5 as requested
            } catch (e) { console.warn('Could not fetch medicines', e); }
          }

          if (!prevention) {
            try {
              const prevs = await pb.collection('prevention_strategies').getFullList({
                filter: `disease_name = "${diseaseName}"`,
                $autoCancel: false
              });
              prevention = prevs[0];
            } catch (e) { console.warn('Could not fetch prevention', e); }
          }

          try {
            const lifes = await pb.collection('lifestyle_recommendations').getFullList({
              filter: `disease_name = "${diseaseName}"`,
              $autoCancel: false
            });
            lifestyle = lifes[0];
          } catch (e) { console.warn('Could not fetch lifestyle', e); }
        }

        setData({ assessment, medicines, prevention, lifestyle });
      } catch (error) {
        console.error(error);
        toast.error('Failed to load detailed report');
        navigate('/dashboard');
      } finally {
        setLoading(false);
      }
    };

    fetchReportData();
  }, [assessmentId, navigate]);

  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        </div>
      </div>
    );
  }

  const { assessment, medicines, prevention, lifestyle } = data;

  // Format prevention data into cards
  const preventionCards = [];
  if (prevention) {
    if (prevention.lifestyle_modifications?.length) {
      preventionCards.push({ title: 'Lifestyle Modifications', steps: prevention.lifestyle_modifications });
    }
    if (prevention.dietary_changes?.length) {
      preventionCards.push({ title: 'Dietary Changes', steps: prevention.dietary_changes });
    }
    if (prevention.exercise_recommendations?.length) {
      preventionCards.push({ title: 'Exercise Plan', steps: prevention.exercise_recommendations });
    }
    if (prevention.stress_management?.length) {
      preventionCards.push({ title: 'Stress Management', steps: prevention.stress_management });
    }
    if (prevention.sleep_recommendations?.length) {
      preventionCards.push({ title: 'Sleep Hygiene', steps: prevention.sleep_recommendations });
    }
    if (prevention.avoid_triggers?.length) {
      preventionCards.push({ title: 'Triggers to Avoid', steps: prevention.avoid_triggers });
    }
  }

  return (
    <>
      <Helmet><title>Detailed Medical Report - HealthX</title></Helmet>
      <div className="min-h-screen flex flex-col bg-gray-50">
        <div className="print-hidden"><Header /></div>
        
        <main className="flex-1 py-8 max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 space-y-10 print:py-0 print:space-y-6">
          
          {/* Action Bar */}
          <div className="flex justify-between items-center print-hidden">
            <Link to={`/results/${assessmentId}`} className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-primary transition-colors">
              <ArrowLeft className="w-4 h-4" /> Back to Results
            </Link>
            <Button onClick={handlePrint} variant="outline" className="gap-2 bg-white shadow-sm">
              <Printer className="w-4 h-4" /> Print Report
            </Button>
          </div>

          {/* 1. Header Section */}
          <section>
            <ColorCodedRiskLevel 
              diseaseName={assessment?.predicted_disease}
              riskLevel={assessment?.risk_level}
              confidence={assessment?.health_score}
              symptoms={assessment?.symptoms_data || []}
            />
          </section>

          {/* 2. Medicine Recommendations */}
          {medicines.length > 0 && (
            <section className="space-y-4">
              <div className="flex items-center gap-3 border-b border-gray-200 pb-2">
                <Pill className="w-6 h-6 text-[hsl(var(--brand-celadon))]" />
                <h2 className="text-2xl font-bold text-gray-900">Prescription Guidelines</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {medicines.map((med) => (
                  <DetailedMedicineCard key={med.id} medicine={med} />
                ))}
              </div>
            </section>
          )}

          {/* 3. Prevention Methods */}
          {preventionCards.length > 0 && (
            <section className="space-y-4">
              <div className="flex items-center gap-3 border-b border-gray-200 pb-2">
                <Shield className="w-6 h-6 text-[hsl(var(--brand-lightblue))]" />
                <h2 className="text-2xl font-bold text-gray-900">Prevention Strategies</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {preventionCards.slice(0, 6).map((card, idx) => (
                  <PreventionMethodCard 
                    key={idx}
                    title={card.title}
                    steps={card.steps}
                    timeline="Ongoing"
                  />
                ))}
              </div>
            </section>
          )}

          {/* 4. Lifestyle Changes */}
          {lifestyle && lifestyle.specific_changes?.length > 0 && (
            <section className="space-y-4">
              <div className="flex items-center gap-3 border-b border-gray-200 pb-2">
                <HeartPulse className="w-6 h-6 text-[hsl(var(--brand-lightgreen))]" />
                <h2 className="text-2xl font-bold text-gray-900">Personalized Lifestyle Plan</h2>
              </div>
              <div className="bg-[hsl(var(--brand-lightgreen))/20] rounded-2xl p-6 print-exact-colors">
                <div className="space-y-6">
                  {lifestyle.specific_changes.map((change, idx) => (
                    <div key={idx} className="bg-white p-4 rounded-xl shadow-sm">
                      <h4 className="font-bold text-gray-900 mb-2">{change.change || change}</h4>
                      {change.why && <p className="text-sm text-gray-600 mb-2"><span className="font-semibold">Why:</span> {change.why}</p>}
                      {change.howToImplement && <p className="text-sm text-gray-600"><span className="font-semibold">How:</span> {change.howToImplement}</p>}
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* 5. Additional Information */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6 print-break-inside-avoid">
            <div className="bg-[hsl(var(--brand-lightyellow))/40] p-6 rounded-2xl border border-[hsl(var(--brand-lightyellow))] print-exact-colors">
              <h3 className="text-lg font-bold text-yellow-900 flex items-center gap-2 mb-3">
                <AlertTriangle className="w-5 h-5" /> When to see a doctor
              </h3>
              <p className="text-sm text-yellow-800 leading-relaxed">
                {prevention?.when_to_see_doctor || 'If symptoms persist for more than 3 days, worsen suddenly, or if you experience high fever, severe pain, or difficulty breathing, seek immediate medical attention.'}
              </p>
            </div>
            
            <div className="bg-red-50 p-6 rounded-2xl border border-red-100 print-exact-colors">
              <h3 className="text-lg font-bold text-red-900 flex items-center gap-2 mb-3">
                <PhoneCall className="w-5 h-5" /> Emergency Warning Signs
              </h3>
              <ul className="list-disc list-inside text-sm text-red-800 space-y-1">
                <li>Difficulty breathing or shortness of breath</li>
                <li>Persistent pain or pressure in the chest</li>
                <li>New confusion or inability to arouse</li>
                <li>Pale, gray, or blue-colored skin, lips, or nail beds</li>
              </ul>
            </div>
          </section>

          <div className="text-center text-sm text-gray-500 pt-8 pb-4 print:pt-4">
            <p>Report generated by HealthX AI Assessment System. This document does not constitute a formal medical diagnosis.</p>
          </div>

        </main>
        <div className="print-hidden"><Footer /></div>
      </div>
    </>
  );
}