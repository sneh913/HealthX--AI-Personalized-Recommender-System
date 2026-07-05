import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { useParams, Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import pb from '@/lib/pocketbaseClient';
import { Button } from '@/components/ui/button';
import { Activity, AlertCircle, FileText, ArrowRight } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import ImprovedPredictionDisplay from '@/components/ImprovedPredictionDisplay.jsx';
import SpecialistRecommendationComponent from '@/components/SpecialistRecommendationComponent.jsx';
import EmergencyAlertComponent from '@/components/EmergencyAlertComponent.jsx';
import { toast } from 'sonner';

const ResultsPage = () => {
  const { assessmentId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [assessment, setAssessment] = useState(null);
  const [predictions, setPredictions] = useState(location.state?.predictions || null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAssessment = async () => {
      try {
        const record = await pb.collection('assessments').getOne(assessmentId, { $autoCancel: false });
        setAssessment(record);
        
        // If predictions weren't passed in navigation state, try to parse them from the record
        if (!predictions && record.medical_data?.predictions) {
          setPredictions(record.medical_data.predictions);
        } else if (!predictions) {
          // Fallback wrapper if no enhanced predictions exist
          setPredictions([{
            disease: { name: record.predicted_disease || 'General Assessment' },
            score: record.health_score || 50,
            confidence: 70,
            riskLevel: record.risk_level || 'LOW',
            keyFactors: ['Derived from historical assessment record']
          }]);
        }
      } catch (error) {
        toast.error('Failed to load assessment results');
        navigate('/dashboard');
      } finally {
        setLoading(false);
      }
    };
    fetchAssessment();
  }, [assessmentId, navigate, predictions]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        </div>
      </div>
    );
  }

  if (!assessment) return null;

  return (
    <>
      <Helmet><title>Diagnostic Results - HealthX</title></Helmet>
      <div className="min-h-screen flex flex-col bg-gray-50/50">
        <Header />
        <main className="flex-1 py-12 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-10">
          
          <EmergencyAlertComponent riskLevel={assessment.risk_level} />

          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.5 }}
          >
            <ImprovedPredictionDisplay predictions={predictions} />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <SpecialistRecommendationComponent disease={assessment.predicted_disease} />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-gray-200"
          >
            <Link to={`/recommendations/${assessmentId}`} className="flex-1">
              <Button className="w-full bg-primary hover:bg-primary/90 text-white h-14 text-lg rounded-xl shadow-md gap-2">
                Continue to Action Plan <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Link to="/doctor-visit-prep" className="flex-1">
              <Button variant="outline" className="w-full h-14 text-lg text-gray-700 bg-white hover:bg-gray-50 rounded-xl gap-2 border-gray-300">
                <FileText className="w-5 h-5" /> Prep for Doctor Visit
              </Button>
            </Link>
          </motion.div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default ResultsPage;