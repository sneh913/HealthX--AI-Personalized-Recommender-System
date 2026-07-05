import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, AlertCircle, Check, Loader2, X, Edit2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { matchSymptomFromVoice } from '@/lib/symptomVoiceMapping.js';

export default function VoiceInputComponent({ onSymptomsDetected }) {
  const [isSupported, setIsSupported] = useState(true);
  const [isRecording, setIsRecording] = useState(false);
  const [language, setLanguage] = useState('en-US');
  const [transcript, setTranscript] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [detectedSymptoms, setDetectedSymptoms] = useState([]);
  
  const recognitionRef = useRef(null);

  useEffect(() => {
    // Check browser compatibility
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setIsSupported(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    
    recognition.onstart = () => {
      setIsRecording(true);
      setErrorMsg('');
    };

    recognition.onresult = (event) => {
      let currentTranscript = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        currentTranscript += event.results[i][0].transcript;
      }
      setTranscript(prev => {
        // If interim, we replace the last part, if final we append.
        // For simplicity in continuous mode, we just build the full string from all results.
        let fullTranscript = '';
        for (let i = 0; i < event.results.length; i++) {
          fullTranscript += event.results[i][0].transcript;
        }
        return fullTranscript;
      });
    };

    recognition.onerror = (event) => {
      console.error('Speech recognition error:', event.error);
      setIsRecording(false);
      if (event.error === 'not-allowed') {
        setErrorMsg('Microphone access denied. Please allow microphone permissions.');
      } else if (event.error === 'network') {
        setErrorMsg('Network error occurred during transcription.');
      } else {
        setErrorMsg(`Microphone error: ${event.error}`);
      }
    };

    recognition.onend = () => {
      setIsRecording(false);
    };

    recognitionRef.current = recognition;

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  // Update language when changed
  useEffect(() => {
    if (recognitionRef.current) {
      recognitionRef.current.lang = language;
    }
  }, [language]);

  // Process transcript to find symptoms when recording stops or transcript is updated
  useEffect(() => {
    if (transcript && !isRecording) {
      const matches = matchSymptomFromVoice(transcript);
      setDetectedSymptoms(matches);
    }
  }, [transcript, isRecording]);

  const toggleRecording = () => {
    if (!recognitionRef.current) return;

    if (isRecording) {
      recognitionRef.current.stop();
    } else {
      try {
        setTranscript('');
        setDetectedSymptoms([]);
        recognitionRef.current.start();
      } catch (err) {
        console.error(err);
        setErrorMsg('Failed to start recording. Please try again.');
      }
    }
  };

  const handleApplySymptoms = () => {
    if (detectedSymptoms.length > 0 && onSymptomsDetected) {
      onSymptomsDetected(detectedSymptoms);
      setTranscript('');
      setDetectedSymptoms([]);
      setIsEditing(false);
    }
  };

  const handleClear = () => {
    setTranscript('');
    setDetectedSymptoms([]);
    setErrorMsg('');
    setIsEditing(false);
  };

  if (!isSupported) {
    return (
      <Alert variant="destructive" className="bg-red-50 text-red-900 border-red-200">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Voice Input Not Supported</AlertTitle>
        <AlertDescription>
          Your browser does not support the Web Speech API. Please use Google Chrome or Safari for voice input, or type your symptoms manually below.
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm space-y-4">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h3 className="font-semibold text-gray-900 flex items-center gap-2">
            <Mic className="w-5 h-5 text-primary" /> Voice Input
          </h3>
          <p className="text-sm text-gray-500">Describe how you're feeling and we'll extract the symptoms.</p>
        </div>
        
        <Select value={language} onValueChange={setLanguage} disabled={isRecording}>
          <SelectTrigger className="w-[140px] bg-white">
            <SelectValue placeholder="Language" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="en-US">English</SelectItem>
            <SelectItem value="hi-IN">Hindi (हिंदी)</SelectItem>
            <SelectItem value="mr-IN">Marathi (मराठी)</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex gap-4 items-stretch">
        <div className="flex-shrink-0 flex flex-col gap-2">
          <Button 
            type="button"
            onClick={toggleRecording} 
            className={`w-14 h-14 rounded-full flex items-center justify-center transition-all ${
              isRecording 
                ? 'bg-red-100 text-red-600 hover:bg-red-200 shadow-[0_0_15px_rgba(220,38,38,0.5)]' 
                : 'bg-primary text-white hover:bg-primary/90 shadow-md'
            }`}
          >
            {isRecording ? <MicOff className="w-6 h-6 animate-pulse" /> : <Mic className="w-6 h-6" />}
          </Button>
          {isRecording && <span className="text-xs text-red-600 font-medium text-center animate-pulse">Recording...</span>}
        </div>

        <div className="flex-1 space-y-2">
          {isEditing ? (
            <Textarea 
              value={transcript}
              onChange={(e) => setTranscript(e.target.value)}
              placeholder="Edit your transcribed symptoms here..."
              className="min-h-[80px] resize-y bg-gray-50"
              autoFocus
              onBlur={() => {
                setIsEditing(false);
                setDetectedSymptoms(matchSymptomFromVoice(transcript));
              }}
            />
          ) : (
            <div 
              className={`w-full min-h-[80px] p-3 rounded-lg border ${
                isRecording ? 'border-primary/50 bg-blue-50/30' : 'border-gray-200 bg-gray-50'
              } text-sm text-gray-700 whitespace-pre-wrap cursor-text`}
              onClick={() => !isRecording && transcript && setIsEditing(true)}
            >
              {transcript || (isRecording ? <span className="text-gray-400 italic">Listening... Speak clearly.</span> : <span className="text-gray-400 italic">Click the microphone and start speaking.</span>)}
            </div>
          )}
          
          {(transcript || isRecording) && (
            <div className="flex justify-between items-center">
              <div className="flex gap-2">
                {!isRecording && transcript && (
                  <>
                    <Button type="button" variant="ghost" size="sm" onClick={() => setIsEditing(!isEditing)} className="text-gray-500 h-8 px-2">
                      <Edit2 className="w-3.5 h-3.5 mr-1.5" /> Edit
                    </Button>
                    <Button type="button" variant="ghost" size="sm" onClick={handleClear} className="text-gray-500 hover:text-red-600 h-8 px-2">
                      <X className="w-3.5 h-3.5 mr-1.5" /> Clear
                    </Button>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {errorMsg && (
        <p className="text-sm text-red-600 font-medium flex items-center gap-1.5">
          <AlertCircle className="w-4 h-4" /> {errorMsg}
        </p>
      )}

      {detectedSymptoms.length > 0 && !isRecording && (
        <div className="pt-3 border-t border-gray-100 animate-in fade-in slide-in-from-top-2">
          <p className="text-sm font-medium text-gray-700 mb-2">We detected these symptoms:</p>
          <div className="flex flex-wrap gap-2 mb-3">
            {detectedSymptoms.map((sym, idx) => (
              <Badge key={idx} className="bg-primary/10 text-primary hover:bg-primary/20 border-primary/20">
                {sym}
              </Badge>
            ))}
          </div>
          <Button type="button" onClick={handleApplySymptoms} className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-white gap-2">
            <Check className="w-4 h-4" /> Add to Assessment
          </Button>
        </div>
      )}
    </div>
  );
}