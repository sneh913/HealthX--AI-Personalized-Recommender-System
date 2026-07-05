import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { Button } from '@/components/ui/button';
import { Activity, LogOut, User, Globe, WifiOff, Bell, ChevronDown } from 'lucide-react';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from '@/components/ui/dropdown-menu';

const Header = () => {
  const { isAuthenticated, currentUser, logout } = useAuth();
  const { language, setLanguage, t } = useLanguage();
  const location = useLocation();
  const [isOffline, setIsOffline] = useState(!navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const isActive = (path) => location.pathname === path;

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900 tracking-tight">HealthX</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link to="/" className={`text-sm font-medium transition-colors ${isActive('/') ? 'text-primary' : 'text-gray-600 hover:text-primary'}`}>{t('home')}</Link>
            {isAuthenticated && (
              <>
                <Link to="/dashboard" className={`text-sm font-medium transition-colors ${isActive('/dashboard') ? 'text-primary' : 'text-gray-600 hover:text-primary'}`}>{t('dashboard')}</Link>
                <Link to="/emergency" className={`text-sm font-medium transition-colors ${isActive('/emergency') ? 'text-red-600' : 'text-gray-600 hover:text-red-600'}`}>{t('emergency')}</Link>
              </>
            )}
            <Link to="/about" className={`text-sm font-medium transition-colors ${isActive('/about') ? 'text-primary' : 'text-gray-600 hover:text-primary'}`}>{t('about')}</Link>
          </nav>

          <div className="flex items-center gap-3">
            {isOffline && (
              <div className="hidden sm:flex items-center gap-1 px-2 py-1 bg-yellow-100 text-yellow-800 rounded text-xs font-medium">
                <WifiOff className="w-3 h-3" /> Offline
              </div>
            )}
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="gap-1 px-2">
                  <Globe className="w-4 h-4" />
                  <span className="font-bold">{language}</span>
                  <ChevronDown className="w-3 h-3 opacity-50" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setLanguage('EN')}>English (EN)</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLanguage('HI')}>हिंदी (HI)</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLanguage('MR')}>मराठी (MR)</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {isAuthenticated ? (
              <>
                <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-lighter-bg rounded-lg ml-2">
                  <User className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium text-gray-700 truncate max-w-[100px]">
                    {currentUser?.name || 'Guest'}
                  </span>
                </div>
                <Button onClick={logout} variant="outline" size="sm" className="gap-2">
                  <LogOut className="w-4 h-4" />
                  <span className="hidden sm:inline">{t('logout')}</span>
                </Button>
              </>
            ) : (
              <Link to="/login" className="ml-2">
                <Button size="sm" className="bg-primary hover:bg-primary/90 text-white">
                  {t('login')}
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;