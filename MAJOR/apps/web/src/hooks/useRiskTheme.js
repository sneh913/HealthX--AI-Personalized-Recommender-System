import { useMemo } from 'react';

export const useRiskTheme = (riskLevel) => {
  return useMemo(() => {
    switch (riskLevel?.toUpperCase()) {
      case 'HIGH':
        return {
          wrapper: 'theme-risk-high',
          badge: 'bg-red-100 text-red-800 border-red-200',
          accent: 'text-red-600',
          bgAccent: 'bg-red-50',
          pulse: 'pulse-warning'
        };
      case 'MEDIUM':
        return {
          wrapper: 'theme-risk-medium',
          badge: 'bg-orange-100 text-orange-800 border-orange-200',
          accent: 'text-orange-600',
          bgAccent: 'bg-orange-50',
          pulse: ''
        };
      case 'LOW':
        return {
          wrapper: 'theme-risk-low',
          badge: 'bg-green-100 text-green-800 border-green-200',
          accent: 'text-green-600',
          bgAccent: 'bg-green-50',
          pulse: ''
        };
      default:
        return {
          wrapper: '',
          badge: 'bg-gray-100 text-gray-800 border-gray-200',
          accent: 'text-gray-600',
          bgAccent: 'bg-gray-50',
          pulse: ''
        };
    }
  }, [riskLevel]);
};