import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { BarChart3 } from 'lucide-react';

const mockScoreData = [
  { date: 'Jan', score: 65 }, { date: 'Feb', score: 68 }, { date: 'Mar', score: 75 },
  { date: 'Apr', score: 72 }, { date: 'May', score: 80 }, { date: 'Jun', score: 85 }
];

const mockSymptomData = [
  { name: 'Headache', count: 12 }, { name: 'Fever', count: 8 }, 
  { name: 'Cough', count: 15 }, { name: 'Fatigue', count: 20 }
];

const HealthAnalyticsDashboard = () => {
  return (
    <>
      <Helmet><title>Health Analytics - HealthX</title></Helmet>
      <div className="min-h-screen flex flex-col bg-lighter-bg">
        <Header />
        <main className="flex-1 py-12 max-w-7xl mx-auto w-full px-4">
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight flex items-center gap-3 mb-8">
            <BarChart3 className="w-8 h-8 text-primary" /> Health Analytics
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="font-bold text-lg text-gray-900 mb-6">Health Score Trend (6 Months)</h3>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={mockScoreData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="date" axisLine={false} tickLine={false} />
                    <YAxis domain={[0, 100]} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                    <Line type="monotone" dataKey="score" stroke="hsl(var(--primary))" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="font-bold text-lg text-gray-900 mb-6">Reported Symptoms Frequency</h3>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={mockSymptomData} layout="vertical" margin={{ left: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                    <XAxis type="number" axisLine={false} tickLine={false} />
                    <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                    <Bar dataKey="count" fill="hsl(var(--secondary))" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default HealthAnalyticsDashboard;