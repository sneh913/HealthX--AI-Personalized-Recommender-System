import React from 'react';
import { Link } from 'react-router-dom';
import { Activity } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-950 text-gray-300 mt-auto border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold text-white tracking-tight">HealthX</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed max-w-md mb-4">
              Personalized Healthcare Recommender System. Built with React, TailwindCSS, PocketBase, and Express.js.
            </p>
            <div className="p-3 bg-gray-900 rounded-lg border border-gray-800 text-xs text-gray-400">
              <strong>Disclaimer:</strong> This project is for educational purposes only. It does not replace professional medical advice.
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Project Team</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Aditi Namde</li>
              <li>Prathamesh Kusram</li>
              <li>Snehal Mane</li>
              <li className="pt-2 text-primary">Guide: Dr. Minakshi Vharkate</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
              <li><a href="mailto:contact@healthx.local" className="hover:text-white transition-colors">Contact Support</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-gray-800 text-sm text-center text-gray-500">
          © {new Date().getFullYear()} HealthX Team. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;