import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Activity, Shield, Zap, ArrowRight, HeartPulse, Stethoscope, Clock } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

const HomePage = () => {
  return (
    <>
      <Helmet>
        <title>HealthX - Personalized Healthcare Recommender</title>
        <meta name="description" content="AI-powered personalized healthcare recommender system." />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-lighter-bg">
        <Header />

        <main className="flex-1">
          {/* Hero Section */}
          <section className="relative min-h-[85vh] flex items-center overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-light-bg via-lighter-bg to-white opacity-90" />
            
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="space-y-8"
                >
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full">
                    <Activity className="w-4 h-4 text-primary" />
                    <span className="text-sm font-medium text-primary">Personalized Healthcare Recommender</span>
                  </div>

                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight tracking-tight">
                    Your health, understood and guided by AI
                  </h1>

                  <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-prose">
                    Get instant health insights, personalized diet and medicine recommendations, and manage your family's medical history securely in one place.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link to="/login">
                      <Button size="lg" className="bg-primary hover:bg-primary/90 text-white gap-2 w-full sm:w-auto rounded-xl">
                        Get Started
                        <ArrowRight className="w-5 h-5" />
                      </Button>
                    </Link>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="relative"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl blur-3xl" />
                  <img
                    src="https://images.unsplash.com/photo-1695548111226-c118c8d48d0e"
                    alt="Wellness and healthcare"
                    className="relative rounded-3xl shadow-2xl w-full h-auto object-cover aspect-[4/3]"
                  />
                </motion.div>
              </div>
            </div>
          </section>

          {/* Why HealthX Section */}
          <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 tracking-tight">Why HealthX?</h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">A comprehensive ecosystem designed for your well-being.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[
                  { icon: HeartPulse, title: 'Personalized Recommendations', desc: 'Diet, medicine, and lifestyle advice tailored to your specific symptoms and history.' },
                  { icon: Clock, title: 'Medical History Tracking', desc: 'Keep all your past records, prescriptions, and doctor notes organized.' },
                  { icon: Zap, title: 'Emergency Support', desc: 'Fast triage system and nearest hospital integration for critical moments.' },
                  { icon: Shield, title: 'Privacy & Security', desc: 'Your health data is encrypted and strictly controlled by you.' },
                  { icon: Stethoscope, title: 'Preventive Healthcare', desc: 'Daily tips and risk trend analysis to keep you ahead of potential issues.' },
                  { icon: Activity, title: 'AI Insights', desc: 'Explainable AI that shows exactly why a certain risk level was calculated.' }
                ].map((feature, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="p-6 rounded-2xl bg-lighter-bg border border-gray-100 hover:shadow-lg transition-all"
                  >
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-4 shadow-sm">
                      <feature.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default HomePage;