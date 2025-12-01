import { useState } from 'react';
import Login from '../components/Login';
import Signup from '../components/Signup';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';

export default function AuthPage() {
  const [currentPage, setCurrentPage] = useState('login');

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 via-black to-gray-950 flex flex-col">
      
      <Navbar />

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center px-4">
        <div className="w-full max-w-md">
          <div className="bg-gradient-to-br from-gray-800/40 to-gray-900/30 backdrop-blur-xl border-2 border-gray-600/50 rounded-3xl p-10 shadow-2xl">
            
            {/* Title Section - NO ICON DOT */}
            <div className="text-center mb-8">
              <h1 className="text-5xl font-bold text-white mb-2 tracking-tight">
                Welcome to
              </h1>
              <h2 className="text-5xl font-bold bg-gradient-to-r from-teal-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent mb-4">
                Talk@FCIT
              </h2>
              <p className="text-gray-300 text-sm leading-relaxed">
                Connect and collaborate with fellow university students!
              </p>
            </div>

            {/* Divider */}
            <div className="h-px bg-gradient-to-r from-transparent via-teal-500/30 to-transparent mb-8"></div>

            {/* Forms */}
            {currentPage === 'login' ? (
              <Login onSwitchToSignup={() => setCurrentPage('signup')} />
            ) : (
              <Signup onSwitchToLogin={() => setCurrentPage('login')} />
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}