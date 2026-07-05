import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { Button } from '@/components/ui/button';
import { UserCircle, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';

const GuestLoginPage = () => {
  const navigate = useNavigate();
  const { loginAsGuest } = useAuth();

  const handleGuestLogin = () => {
    loginAsGuest();
    toast.success('Logged in as guest');
    navigate('/dashboard');
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <UserCircle className="w-8 h-8 text-primary" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Continue as guest</h2>
        <p className="text-gray-600">Try HealthX without creating an account</p>
      </div>

      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
        <p className="text-sm text-yellow-800">
          <strong>Note:</strong> Guest sessions are temporary. Your data will not be saved permanently.
        </p>
      </div>

      <Button 
        onClick={handleGuestLogin}
        className="w-full bg-primary hover:bg-primary/90 gap-2"
      >
        Continue as guest
        <ArrowRight className="w-4 h-4" />
      </Button>

      <div className="space-y-2 text-sm text-gray-600">
        <p className="font-medium">Guest mode limitations:</p>
        <ul className="list-disc list-inside space-y-1 ml-2">
          <li>Data is not saved between sessions</li>
          <li>Cannot access medical history</li>
          <li>Limited to basic features</li>
        </ul>
      </div>
    </div>
  );
};

export default GuestLoginPage;