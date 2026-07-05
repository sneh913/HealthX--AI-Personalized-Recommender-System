import React, { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Camera, X, Image as ImageIcon } from 'lucide-react';
import { toast } from 'sonner';

const ImageAnalysisComponent = ({ onSymptomsDetected }) => {
  const [image, setImage] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const fileInputRef = useRef(null);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error('Image must be under 5MB');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result);
        simulateAnalysis();
      };
      reader.readAsDataURL(file);
    }
  };

  const simulateAnalysis = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      // Simulate detection of a rash
      onSymptomsDetected(['Rash']);
      toast.success('Image analyzed. Detected potential: Rash');
    }, 2000);
  };

  return (
    <div className="p-4 bg-purple-50 border border-purple-100 rounded-xl mb-4">
      <div className="flex items-center justify-between mb-3">
        <h4 className="font-semibold text-purple-900 flex items-center gap-2">
          <Camera className="w-4 h-4" /> Visual Symptom Check
        </h4>
        {!image && (
          <Button variant="secondary" size="sm" onClick={() => fileInputRef.current?.click()}>
            Upload Image
          </Button>
        )}
        <input 
          type="file" 
          accept="image/jpeg, image/png, image/webp" 
          className="hidden" 
          ref={fileInputRef}
          onChange={handleImageChange}
        />
      </div>

      {image && (
        <div className="relative inline-block w-full max-w-[200px]">
          <img src={image} alt="Symptom preview" className="rounded-lg border border-purple-200 w-full h-auto object-cover" />
          <Button 
            size="icon" 
            variant="destructive" 
            className="absolute -top-2 -right-2 w-6 h-6 rounded-full"
            onClick={() => setImage(null)}
          >
            <X className="w-3 h-3" />
          </Button>
          {isAnalyzing && (
            <div className="absolute inset-0 bg-white/60 flex items-center justify-center rounded-lg">
              <span className="text-sm font-bold text-purple-900 animate-pulse">Analyzing...</span>
            </div>
          )}
        </div>
      )}
      <p className="text-xs text-purple-700 mt-2 opacity-70">Disclaimer: AI image analysis is for guidance only, not medical diagnosis.</p>
    </div>
  );
};

export default ImageAnalysisComponent;