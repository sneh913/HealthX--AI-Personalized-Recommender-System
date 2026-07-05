import React from 'react';
import { Activity, AlertTriangle, CheckCircle2, Info } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';

export default function ColorCodedRiskLevel({ diseaseName, riskLevel, confidence, symptoms = [] }) {
  const getRiskStyles = (level) => {
    switch (level?.toUpperCase()) {
      case 'HIGH':
        return {
          badge: 'bg-[hsl(var(--risk-high))] text-white border-transparent',
          progress: '[&>div]:bg-[hsl(var(--risk-high))]',
          icon: <AlertTriangle className="w-6 h-6 text-white" />
        };
      case 'MEDIUM':
        return {
          badge: 'bg-[hsl(var(--risk-medium))] text-yellow-950 border-transparent',
          progress: '[&>div]:bg-[hsl(var(--risk-medium))]',
          icon: <Info className="w-6 h-6 text-yellow-950" />
        };
      case 'LOW':
      default:
        return {
          badge: 'bg-[hsl(var(--risk-low))] text-green-950 border-transparent',
          progress: '[&>div]:bg-[hsl(var(--risk-low))]',
          icon: <CheckCircle2 className="w-6 h-6 text-green-950" />
        };
    }
  };

  const styles = getRiskStyles(riskLevel);

  return (
    <Card className="overflow-hidden border-none shadow-lg print-break-inside-avoid print-exact-colors">
      <div className="bg-[hsl(var(--brand-kelly))] p-6 text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">{diseaseName || 'General Assessment'}</h2>
          </div>
          <p className="text-white/90 text-sm max-w-xl">
            Based on your reported symptoms and medical history, this is the primary condition identified by our analysis.
          </p>
        </div>
        <div className="flex flex-col items-end gap-2 w-full md:w-auto">
          <Badge className={`text-sm px-4 py-1.5 font-bold uppercase tracking-wider ${styles.badge}`}>
            {riskLevel || 'LOW'} RISK
          </Badge>
          <div className="text-right w-full md:w-48 mt-2">
            <div className="flex justify-between text-xs font-medium mb-1.5 text-white/90">
              <span>Confidence Score</span>
              <span>{Math.round(confidence || 0)}%</span>
            </div>
            <Progress value={confidence || 0} className={`h-2 bg-white/30 ${styles.progress}`} />
          </div>
        </div>
      </div>
      
      {symptoms.length > 0 && (
        <CardContent className="p-6 bg-white">
          <h3 className="text-sm font-semibold text-gray-900 mb-3 uppercase tracking-wider">Key Symptoms Matched</h3>
          <div className="flex flex-wrap gap-2">
            {symptoms.map((sym, idx) => (
              <Badge key={idx} variant="outline" className="bg-gray-50 text-gray-700 border-gray-200">
                {sym.name || sym}
              </Badge>
            ))}
          </div>
        </CardContent>
      )}
    </Card>
  );
}