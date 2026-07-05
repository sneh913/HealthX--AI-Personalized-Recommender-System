import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Slider } from '@/components/ui/slider';
import { Activity, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { motion } from 'framer-motion';

const WhatIfSimulationPage = () => {
  const [exercise, setExercise] = useState(2);
  const [sleep, setSleep] = useState(6);
  const [diet, setDiet] = useState(50);

  // Baseline score calculation mock
  const baseScore = 60;
  const simulatedScore = Math.min(100, Math.round(baseScore + (exercise * 2) + ((sleep - 6) * 3) + ((diet - 50) * 0.2)));

  return (
    <>
      <Helmet><title>What-If Simulation - HealthX</title></Helmet>
      <div className="min-h-screen flex flex-col bg-lighter-bg">
        <Header />
        <main className="flex-1 py-12 max-w-5xl mx-auto w-full px-4">
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight flex items-center gap-3 mb-8">
            <Activity className="w-8 h-8 text-primary" /> Health Simulator
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-8">
              <h3 className="font-bold text-xl text-gray-900">Adjust Lifestyle Factors</h3>
              
              <div>
                <div className="flex justify-between mb-2">
                  <span className="font-medium text-gray-700">Exercise (days/week)</span>
                  <span className="font-bold text-primary">{exercise} days</span>
                </div>
                <Slider value={[exercise]} onValueChange={v => setExercise(v[0])} max={7} step={1} />
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="font-medium text-gray-700">Sleep (hours/night)</span>
                  <span className="font-bold text-indigo-600">{sleep} hrs</span>
                </div>
                <Slider value={[sleep]} onValueChange={v => setSleep(v[0])} min={4} max={10} step={1} />
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="font-medium text-gray-700">Diet Quality (%)</span>
                  <span className="font-bold text-green-600">{diet}%</span>
                </div>
                <Slider value={[diet]} onValueChange={v => setDiet(v[0])} max={100} step={5} />
              </div>
            </div>

            <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-8 flex flex-col items-center justify-center border border-primary/20">
              <h3 className="text-lg font-medium text-gray-600 mb-2">Projected Health Score</h3>
              <motion.div 
                key={simulatedScore}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-7xl font-extrabold text-primary mb-4"
              >
                {simulatedScore}
              </motion.div>
              
              <div className="flex items-center gap-2 text-lg font-medium">
                {simulatedScore > baseScore ? (
                  <span className="text-green-600 flex items-center"><ArrowUpRight className="w-5 h-5 mr-1" /> Improved by {simulatedScore - baseScore} pts</span>
                ) : simulatedScore < baseScore ? (
                  <span className="text-red-500 flex items-center"><ArrowDownRight className="w-5 h-5 mr-1" /> Dropped by {baseScore - simulatedScore} pts</span>
                ) : (
                  <span className="text-gray-500">No change</span>
                )}
              </div>
              <p className="text-center mt-6 text-sm text-gray-600">Making these sustainable changes could significantly reduce your long-term health risks.</p>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default WhatIfSimulationPage;