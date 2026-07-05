import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Mail, ArrowRight, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

// 4 digits — matches OTP_LENGTH on the API. Change both together if you
// ever want to bump this to 6.
const OTP_LENGTH = 4;

const OTPLoginPage = () => {
  const navigate = useNavigate();
  const { requestOTP, authWithOTP } = useAuth();

  // step 1 = enter email, step 2 = enter code
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSendCode = async (e) => {
    e.preventDefault();

    const trimmed = email.trim();
    if (!trimmed) {
      toast.error('Please enter your email');
      return;
    }

    setLoading(true);
    try {
      await requestOTP(trimmed);
      setStep(2);
      toast.success(`We sent a ${OTP_LENGTH}-digit code to ${trimmed}`);
    } catch (error) {
      // The API returns a clean message; show it verbatim so the user
      // sees the resend cooldown, rate-limit, or delivery error.
      toast.error(error?.message || 'Failed to send code. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async (e) => {
    e.preventDefault();

    if (code.length !== OTP_LENGTH) {
      toast.error(`Please enter the ${OTP_LENGTH}-digit code`);
      return;
    }

    setLoading(true);
    try {
      await authWithOTP(code, email.trim());
      toast.success('Login successful');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error?.message || 'Invalid code. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setLoading(true);
    try {
      await requestOTP(email.trim());
      toast.success('New code sent to your email');
      setCode('');
    } catch (error) {
      toast.error(error?.message || 'Failed to resend code');
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    setStep(1);
    setCode('');
  };

  if (step === 1) {
    return (
      <form onSubmit={handleSendCode} className="space-y-6">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Mail className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Login with email</h2>
          <p className="text-gray-600">We'll send you a {OTP_LENGTH}-digit verification code</p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Email address</Label>
          <Input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            autoComplete="email"
            required
          />
        </div>

        <Button
          type="submit"
          disabled={loading}
          className="w-full bg-primary hover:bg-primary/90 gap-2"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Sending code...
            </>
          ) : (
            <>
              Send verification code
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </Button>
      </form>
    );
  }

  return (
    <form onSubmit={handleVerify} className="space-y-6">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <Mail className="w-8 h-8 text-primary" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Enter verification code</h2>
        <p className="text-gray-600">
          We sent a {OTP_LENGTH}-digit code to <span className="font-medium">{email}</span>
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="code">Verification code</Label>
        <Input
          id="code"
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          value={code}
          onChange={(e) => {
            // Restrict to digits and clamp length defensively.
            const next = e.target.value.replace(/\D/g, '').slice(0, OTP_LENGTH);
            setCode(next);
          }}
          placeholder={'0'.repeat(OTP_LENGTH)}
          maxLength={OTP_LENGTH}
          required
          className="text-center text-2xl tracking-[0.5em] font-mono"
        />
      </div>

      <Button
        type="submit"
        disabled={loading || code.length !== OTP_LENGTH}
        className="w-full bg-primary hover:bg-primary/90 gap-2"
      >
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Verifying...
          </>
        ) : (
          <>
            Verify and login
            <ArrowRight className="w-4 h-4" />
          </>
        )}
      </Button>

      <div className="flex items-center justify-between text-sm">
        <button
          type="button"
          onClick={handleBack}
          disabled={loading}
          className="text-gray-600 hover:text-gray-900"
        >
          ← Use a different email
        </button>
        <button
          type="button"
          onClick={handleResend}
          disabled={loading}
          className="text-primary hover:underline"
        >
          Resend code
        </button>
      </div>
    </form>
  );
};

export default OTPLoginPage;
