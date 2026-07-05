import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext.jsx';
import pb from '@/lib/pocketbaseClient';
import { Button } from '@/components/ui/button';
import { Activity, FileText, History, BarChart3, Users, AlertTriangle, ArrowRight, MapPin } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import HealthCoachComponent from '@/components/HealthCoachComponent.jsx';
import EmergencyAlertComponent from '@/components/EmergencyAlertComponent.jsx';
import ContextDebugPanel from '@/components/ContextDebugPanel.jsx';

const DashboardPage = () => {
  const { currentUser } = useAuth();
  const [latestAssessment, setLatestAssessment] = useState(null);

  useEffect(() => {
    const fetchLatest = async () => {
      if (!currentUser?.id) return;
      try {
        const records = await pb.collection('assessments').getList(1, 1, {
          filter: `user_id="${currentUser.id}"`,
          sort: '-created',
          $autoCancel: false
        });
        if (records.items.length > 0) setLatestAssessment(records.items[0]);
      } catch (error) {
        console.error('Error fetching:', error);
      }
    };
    fetchLatest();
  }, [currentUser]);

  return (
    <>
      <Helmet><title>Dashboard - HealthX</title></Helmet>
      <div className="min-h-screen flex flex-col bg-lighter-bg">
        <Header />
        <main className="flex-1 py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <ContextDebugPanel />
            
            <EmergencyAlertComponent riskLevel={latestAssessment?.risk_level} />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              <motion.div className="lg:col-span-2 bg-white rounded-3xl p-8 shadow-sm border border-gray-100 flex flex-col justify-center">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Hello, {currentUser?.name || 'Guest'}!</h1>
                <p className="text-gray-600 mb-6">Stay proactive about your health.</p>
                <div className="flex flex-wrap gap-4">
                  <Link to="/assessment">
                    <Button size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-xl gap-2">
                      Start Check <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                  <Link to="/hospital-finder">
                    <Button size="lg" variant="outline" className="rounded-xl gap-2 text-gray-700 bg-gray-50 border-gray-200 hover:bg-gray-100">
                      <MapPin className="w-4 h-4 text-blue-500" /> Hospital Finder
                    </Button>
                  </Link>
                </div>
              </motion.div>

              <div className="flex flex-col gap-6">
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                  <h3 className="font-bold text-gray-900 mb-2">Latest Status</h3>
                  {latestAssessment ? (
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-gray-500 text-sm">Risk</span>
                        <span className="font-bold text-sm">{latestAssessment.risk_level}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-500 text-sm">Score</span>
                        <span className="font-bold text-lg text-primary">{latestAssessment.health_score}</span>
                      </div>
                    </div>
                  ) : <p className="text-sm text-gray-500">No assessments yet.</p>}
                </div>
              </div>
            </div>

            <div className="mb-8">
              <HealthCoachComponent userContext={latestAssessment} />
            </div>

            <h2 className="text-xl font-bold text-gray-900 mb-4">Features</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { title: 'Assessment', icon: Activity, link: '/assessment', color: 'bg-blue-50 text-blue-600' },
                { title: 'Analytics', icon: BarChart3, link: '/health-analytics', color: 'bg-indigo-50 text-indigo-600' },
                { title: 'Simulate', icon: Activity, link: '/what-if-simulation', color: 'bg-teal-50 text-teal-600' },
                { title: 'Family', icon: Users, link: '/family-profiles', color: 'bg-orange-50 text-orange-600' },
              ].map((item, i) => (
                <Link key={i} to={item.link}>
                  <motion.div whileHover={{ y: -4 }} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-full flex flex-col items-center justify-center text-center gap-3">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${item.color}`}>
                      <item.icon className="w-6 h-6" />
                    </div>
                    <span className="font-medium text-gray-900 text-sm">{item.title}</span>
                  </motion.div>
                </Link>
              ))}
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default DashboardPage;