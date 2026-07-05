import React from 'react';
import { AlertCircle, Activity, HeartPulse, ChevronRight } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';

export default function ImprovedPredictionDisplay({ predictions = [] }) {
  if (!predictions || predictions.length === 0) {
    return (
      <Card className="bg-gray-50 border-dashed border-2">
        <CardContent className="flex flex-col items-center justify-center p-12 text-center">
          <Activity className="w-12 h-12 text-gray-300 mb-4" />
          <p className="text-lg font-medium text-gray-600">No specific conditions detected.</p>
          <p className="text-sm text-gray-500 max-w-md mt-2">
            Based on your inputs, our AI model did not find strong matches for high-risk conditions. Please consult a doctor if you feel unwell.
          </p>
        </CardContent>
      </Card>
    );
  }

  const getRiskColor = (level) => {
    switch(level?.toUpperCase()) {
      case 'HIGH': return 'bg-red-100 text-red-800 border-red-200';
      case 'MEDIUM': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'LOW': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getProgressColor = (level) => {
    switch(level?.toUpperCase()) {
      case 'HIGH': return '[&>div]:bg-red-500';
      case 'MEDIUM': return '[&>div]:bg-yellow-500';
      case 'LOW': return '[&>div]:bg-green-500';
      default: return '[&>div]:bg-primary';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-primary/10 rounded-xl">
          <HeartPulse className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight">AI Diagnostic Predictions</h2>
          <p className="text-sm text-gray-500">Based on multi-factor analysis of your symptoms, medical history, and lifestyle.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {predictions.map((pred, index) => (
          <Card 
            key={index} 
            className={`overflow-hidden transition-all duration-300 hover:shadow-lg ${
              index === 0 ? 'border-primary/40 ring-1 ring-primary/20 shadow-md' : 'border-border'
            }`}
          >
            <div className={`h-2 w-full ${
              pred.riskLevel === 'HIGH' ? 'bg-red-500' : 
              pred.riskLevel === 'MEDIUM' ? 'bg-yellow-500' : 'bg-green-500'
            }`} />
            <CardHeader className="pb-3 flex flex-row items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <Badge variant="outline" className={`font-bold tracking-wide ${getRiskColor(pred.riskLevel)}`}>
                    {pred.riskLevel} RISK
                  </Badge>
                  {index === 0 && <Badge className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/20">Top Match</Badge>}
                </div>
                <CardTitle className="text-2xl text-gray-900">{pred.disease?.name}</CardTitle>
                <CardDescription className="text-sm mt-1 max-w-2xl">{pred.disease?.description}</CardDescription>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="text-3xl font-extrabold text-gray-900">{Math.round(pred.confidence)}%</p>
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Confidence</p>
              </div>
            </CardHeader>
            
            <CardContent>
              <div className="mb-6">
                <div className="flex justify-between text-xs font-medium mb-1.5 text-gray-600">
                  <span>Match Score</span>
                  <span>{Math.round(pred.score)}/100</span>
                </div>
                <Progress value={pred.score} className={`h-2.5 bg-gray-100 ${getProgressColor(pred.riskLevel)}`} />
              </div>

              <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <Activity className="w-4 h-4 text-primary" /> Key Contributing Factors
                </h4>
                <ul className="space-y-2">
                  {pred.keyFactors?.map((factor, idx) => (
                    <li key={idx} className="text-sm text-gray-700 flex items-start">
                      <ChevronRight className="w-4 h-4 text-primary shrink-0 mr-1.5 mt-0.5" />
                      <span className="leading-snug">{factor}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      
      <div className="bg-blue-50 text-blue-800 p-4 rounded-xl text-sm flex items-start gap-3 border border-blue-100">
        <AlertCircle className="w-5 h-5 shrink-0 text-blue-600 mt-0.5" />
        <p className="leading-relaxed">
          <strong>Important Disclaimer:</strong> These predictions are generated by an AI algorithm based on the data you provided. 
          They are for informational purposes only and <strong>do not constitute a medical diagnosis</strong>. 
          Always consult with a qualified healthcare professional before making any medical decisions.
        </p>
      </div>
    </div>
  );
}