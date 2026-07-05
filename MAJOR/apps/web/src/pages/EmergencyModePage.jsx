import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { AlertTriangle, Phone, MapPin, Activity, ArrowLeft, HeartPulse, Hotel as Hospital } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const CRITICAL_SYMPTOMS = [
  'Chest pain or pressure', 'Difficulty breathing', 'Severe bleeding', 
  'Loss of consciousness', 'Severe allergic reaction', 'Poisoning', 
  'Severe burns', 'Choking', 'Severe head injury', 'Severe abdominal pain'
];

const EmergencyModePage = () => {
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [severity, setSeverity] = useState(5);
  
  const toggleSymptom = (symptom) => {
    setSelectedSymptoms(prev => 
      prev.includes(symptom) ? prev.filter(s => s !== symptom) : [...prev, symptom]
    );
  };

  const isHighRisk = selectedSymptoms.length > 0 || severity > 7;

  return (
    <>
      <Helmet><title>Emergency Triage - HealthX</title></Helmet>
      
      <div className={`min-h-screen flex flex-col transition-colors duration-500 ${isHighRisk ? 'bg-danger text-white' : 'bg-gray-900 text-white'}`}>
        
        {/* Header Bar */}
        <div className="p-4 flex items-center justify-between border-b border-white/10">
          <Link to="/dashboard">
            <Button variant="ghost" className="text-white hover:bg-white/20 gap-2 font-medium">
              <ArrowLeft className="w-5 h-5"/> Cancel
            </Button>
          </Link>
          <div className="flex items-center gap-2 font-bold tracking-widest text-lg">
            <AlertTriangle className={isHighRisk ? "animate-pulse" : ""} />
            EMERGENCY TRIAGE
          </div>
        </div>

        <main className="flex-1 max-w-3xl mx-auto w-full px-4 py-8 flex flex-col">
          
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-5xl font-extrabold mb-4 tracking-tight">What are you experiencing?</h1>
            <p className="text-white/70 text-lg">Select immediate critical symptoms.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
            {CRITICAL_SYMPTOMS.map(sym => {
              const isSelected = selectedSymptoms.includes(sym);
              return (
                <button
                  key={sym}
                  onClick={() => toggleSymptom(sym)}
                  className={`p-4 rounded-xl text-left font-bold transition-all border-2 ${
                    isSelected 
                      ? 'bg-white text-danger border-white scale-[1.02] shadow-lg' 
                      : 'bg-white/10 text-white border-transparent hover:bg-white/20'
                  }`}
                >
                  {sym}
                </button>
              )
            })}
          </div>

          <div className="bg-white/10 p-6 rounded-2xl mb-8 backdrop-blur-sm border border-white/20">
            <div className="flex justify-between items-end mb-4">
              <h3 className="font-bold text-xl">Overall Pain / Severity</h3>
              <span className="text-3xl font-black">{severity}/10</span>
            </div>
            <Slider 
              value={[severity]} 
              onValueChange={v => setSeverity(v[0])} 
              max={10} min={1} step={1}
              className="py-4"
            />
          </div>

          <AnimatePresence>
            {isHighRisk && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="mt-auto space-y-4"
              >
                <div className="bg-white text-gray-900 p-6 rounded-2xl shadow-2xl pulse-emergency">
                  <h2 className="text-2xl font-black text-danger flex items-center gap-2 mb-2">
                    <HeartPulse className="w-8 h-8" /> SEEK IMMEDIATE HELP
                  </h2>
                  <p className="font-medium text-gray-700 mb-6">Do not wait. Do not drive yourself to the hospital.</p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    <a href="tel:108">
                      <Button size="lg" className="w-full bg-danger hover:bg-danger/90 text-white h-16 text-xl font-bold gap-3 rounded-xl shadow-lg">
                        <Phone className="w-6 h-6 fill-current" /> Call 108
                      </Button>
                    </a>
                    <a href="tel:112">
                      <Button size="lg" className="w-full bg-gray-900 hover:bg-gray-800 text-white h-16 text-xl font-bold gap-3 rounded-xl shadow-lg">
                        <Phone className="w-6 h-6 fill-current" /> Call 112
                      </Button>
                    </a>
                  </div>

                  <Link to="/hospital-finder" className="block mt-4">
                    <Button variant="outline" className="w-full h-14 text-lg border-gray-300 text-gray-800 gap-2 hover:bg-gray-50 rounded-xl">
                      <Hospital className="w-5 h-5" /> Find Nearest Hospital
                    </Button>
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </main>
      </div>
    </>
  );
};

export default EmergencyModePage;