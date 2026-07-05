import React from 'react';
import { AlertTriangle, Phone, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const EmergencyAlertComponent = ({ riskLevel }) => {
  if (riskLevel !== 'HIGH') return null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-red-600 text-white rounded-2xl p-6 shadow-xl mb-8 pulse-warning"
    >
      <h2 className="text-2xl font-bold mb-2 flex items-center gap-2">
        <AlertTriangle className="w-6 h-6" /> HIGH RISK DETECTED
      </h2>
      <p className="mb-6 text-red-100">
        Based on your assessment, you require immediate medical attention. Do not ignore severe symptoms.
      </p>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
        <a href="tel:108">
          <Button size="lg" className="w-full bg-white text-red-600 hover:bg-red-50 gap-2 h-14">
            <Phone className="w-5 h-5" /> Ambulance (108)
          </Button>
        </a>
        <a href="tel:112">
          <Button size="lg" className="w-full bg-white text-red-600 hover:bg-red-50 gap-2 h-14">
            <Phone className="w-5 h-5" /> Emergency (112)
          </Button>
        </a>
        <Link to="/hospital-finder" className="sm:col-span-2 lg:col-span-1">
          <Button size="lg" variant="outline" className="w-full border-red-200 bg-red-700/50 hover:bg-red-700 text-white gap-2 h-14">
            <MapPin className="w-5 h-5" /> Find Hospitals
          </Button>
        </Link>
      </div>
    </motion.div>
  );
};

export default EmergencyAlertComponent;