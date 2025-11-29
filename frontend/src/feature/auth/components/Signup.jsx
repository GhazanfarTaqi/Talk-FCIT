import { useState } from 'react';
import { FiUserCheck, FiArrowRight } from 'react-icons/fi';
import { AiOutlineWarning, AiOutlineCheckCircle } from 'react-icons/ai';

export default function Signup({ onSwitchToLogin }) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleSignup = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!fullName.trim()) {
      setError('Full name is required');
      return;
    }
    if (!email.trim()) {
      setError('Email is required');
      return;
    }
    if (!email.endsWith('@pucit.edu.pk')) {
      setError('Use FCIT email (@pucit.edu.pk)');
      return;
    }
    if (password.length < 8) {
      setError('Password must be 8+ characters');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    console.log('Signup:', { fullName, email, password });
    setSuccess('✓ Account created! Redirecting to login...');
    setTimeout(() => onSwitchToLogin(), 1500);
  };

  return (
    <form onSubmit={handleSignup} className="space-y-4">
      {error && (
        <div className="p-4 bg-red-500/20 border-2 border-red-500 text-red-300 rounded-xl flex items-center gap-3 shadow-md">
          <AiOutlineWarning className="text-xl flex-shrink-0" />
          <span className="text-sm font-medium">{error}</span>
        </div>
      )}

      {success && (
        <div className="p-4 bg-green-500/20 border-2 border-green-500 text-green-300 rounded-xl flex items-center gap-3 shadow-md">
          <AiOutlineCheckCircle className="text-xl flex-shrink-0" />
          <span className="text-sm font-medium">{success}</span>
        </div>
      )}

      {/* Full Name Input - Clean */}
      <input
        type="text"
        placeholder="Full Name"
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
        className="w-full px-6 py-3.5 bg-white/95 text-gray-900 rounded-full placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white font-medium border-2 border-gray-300 hover:border-teal-400 transition shadow-sm"
      />

      {/* Email Input - Clean */}
      <input
        type="email"
        placeholder="your.email@pucit.edu.pk"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full px-6 py-3.5 bg-white/95 text-gray-900 rounded-full placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white font-medium border-2 border-gray-300 hover:border-teal-400 transition shadow-sm"
      />

      {/* Password Input - With Eye Toggle */}
      <div className="relative w-full">
        <input
          type={showPassword ? 'text' : 'password'}
          placeholder="Password (min 8 characters)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full px-6 py-3.5 pr-12 bg-white/95 text-gray-900 rounded-full placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white font-medium border-2 border-gray-300 hover:border-teal-400 transition shadow-sm"
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-teal-500 transition text-lg"
        >
          {showPassword ? '👁️' : '👁️‍🗨️'}
        </button>
      </div>

      {/* Confirm Password Input - With Eye Toggle */}
      <div className="relative w-full">
        <input
          type={showConfirm ? 'text' : 'password'}
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className="w-full px-6 py-3.5 pr-12 bg-white/95 text-gray-900 rounded-full placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white font-medium border-2 border-gray-300 hover:border-teal-400 transition shadow-sm"
        />
        <button
          type="button"
          onClick={() => setShowConfirm(!showConfirm)}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-teal-500 transition text-lg"
        >
          {showConfirm ? '👁️' : '👁️‍🗨️'}
        </button>
      </div>

      {/* Sign Up Button - Enhanced */}
      <button
        type="submit"
        className="w-full py-3 bg-gradient-to-r from-teal-500 to-teal-600 text-black font-bold rounded-full hover:from-teal-600 hover:to-teal-700 transition duration-300 text-base flex items-center justify-center gap-2 shadow-lg hover:shadow-xl border-2 border-teal-600 transform hover:-translate-y-0.5 mt-6"
      >
        <FiUserCheck className="text-lg" />
        Sign Up
      </button>

      {/* Login Button - Enhanced */}
      <button
        type="button"
        onClick={onSwitchToLogin}
        className="w-full py-3 bg-white text-teal-600 font-bold rounded-full hover:bg-gray-50 transition duration-300 text-base flex items-center justify-center gap-2 shadow-lg hover:shadow-xl border-2 border-gray-400 transform hover:-translate-y-0.5"
      >
        <FiArrowRight className="text-lg" />
        Back to Login
      </button>
    </form>
  );
}