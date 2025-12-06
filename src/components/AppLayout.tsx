import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { User, LogOut } from 'lucide-react';
import Hero from './Hero';
import StatsBar from './StatsBar';
import RoleSelector from './RoleSelector';
import HowItWorks from './HowItWorks';
import LockerMap from './LockerMap';
import Features from './Features';
import Footer from './Footer';
import AIChat from './AIChat';

export default function AppLayout() {
  const { user, profile, signOut } = useAuth();

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold text-blue-600">Dollapët Shqip</Link>
          <div className="flex items-center gap-4">
            {user && profile ? (
              <>
                <Link to="/profile">
                  <Button variant="outline" className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    {profile.full_name}
                  </Button>
                </Link>
                <Button variant="ghost" size="icon" onClick={() => signOut()}>
                  <LogOut className="w-4 h-4" />
                </Button>
              </>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="outline">Hyr</Button>
                </Link>
                <Link to="/register">
                  <Button>Regjistrohu</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>
      
      {/* Main Content with top padding for fixed nav */}
      <div className="pt-16">
        <Hero />
        <StatsBar />
        <RoleSelector />
        <HowItWorks />
        <LockerMap />
        <Features />
        <Footer />
        <AIChat />
      </div>
    </div>
  );
}

