import { useState } from 'react';
import { FiLogIn, FiUserPlus } from 'react-icons/fi';
import { AiOutlineWarning } from 'react-icons/ai';

export default function Login({ onSwitchToSignup }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');

    if (!username.trim()) {
      setError('Username is required');
      return;
    }
    if (!password.trim()) {
      setError('Password is required');
      return;
    }

    console.log('Login:', { username, password });
    alert('✓ Login successful!');
    setUsername('');
    setPassword('');
  };

  return (
    <form onSubmit={handleLogin} className="space-y-5">
      {error && (
        <div className="p-4 bg-red-500/20 border-2 border-red-500 text-red-300 rounded-xl flex items-center gap-3 shadow-md">
          <AiOutlineWarning className="text-xl flex-shrink-0" />
          <span className="text-sm font-medium">{error}</span>
        </div>
      )}

      {/* Username Input - Clean */}
      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        className="w-full px-6 py-3.5 bg-white/95 text-gray-900 rounded-full placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white font-medium border-2 border-gray-300 hover:border-teal-400 transition shadow-sm"
      />

      {/* Password Input - With Eye Toggle */}
      <div className="relative w-full">
        <input
          type={showPassword ? 'text' : 'password'}
          placeholder="Password"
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

      {/* Login Button - Enhanced */}
      <button
        type="submit"
        className="w-full py-3 bg-gradient-to-r from-teal-500 to-teal-600 text-black font-bold rounded-full hover:from-teal-600 hover:to-teal-700 transition duration-300 text-base flex items-center justify-center gap-2 shadow-lg hover:shadow-xl border-2 border-teal-600 transform hover:-translate-y-0.5"
      >
        <FiLogIn className="text-lg" />
        Login
      </button>

      {/* Sign Up Button - Enhanced */}
      <button
        type="button"
        onClick={onSwitchToSignup}
        className="w-full py-3 bg-white text-teal-600 font-bold rounded-full hover:bg-gray-50 transition duration-300 text-base flex items-center justify-center gap-2 shadow-lg hover:shadow-xl border-2 border-gray-400 transform hover:-translate-y-0.5"
      >
        <FiUserPlus className="text-lg" />
        Sign Up
      </button>
    </form>
  );
}