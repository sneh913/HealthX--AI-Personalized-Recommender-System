import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Activity, ArrowLeft } from 'lucide-react';
import OTPLoginPage from './OTPLoginPage.jsx';
import GoogleLoginPage from './GoogleLoginPage.jsx';
import GuestLoginPage from './GuestLoginPage.jsx';

const LoginPage = () => {
  return (
    <>
      <Helmet>
        <title>Login - HealthX</title>
        <meta name="description" content="Login to HealthX to access your health assessments and medical history" />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-light-bg via-lighter-bg to-white flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-primary mb-8 transition-colors duration-200">
            <ArrowLeft className="w-4 h-4" />
            Back to home
          </Link>

          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
                <Activity className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">HealthX</h1>
                <p className="text-sm text-gray-600">Login to your account</p>
              </div>
            </div>

            <Tabs defaultValue="otp" className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-8">
                <TabsTrigger value="otp">Email</TabsTrigger>
                <TabsTrigger value="google">Google</TabsTrigger>
                <TabsTrigger value="guest">Guest</TabsTrigger>
              </TabsList>

              <TabsContent value="otp">
                <OTPLoginPage />
              </TabsContent>

              <TabsContent value="google">
                <GoogleLoginPage />
              </TabsContent>

              <TabsContent value="guest">
                <GuestLoginPage />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </>
  );
};

export default LoginPage;