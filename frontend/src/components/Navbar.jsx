// src/components/Navbar.jsx (SHARED - All features use this)
import { FiMessageCircle } from 'react-icons/fi';

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-8 py-5 backdrop-blur-sm border-b border-gray-700/30">
      <div className="flex items-center gap-3 group cursor-pointer">
        <div className="p-2.5 bg-gradient-to-br from-teal-500 to-teal-600 rounded-full group-hover:shadow-lg transition border-2 border-teal-400 shadow-md">
          <FiMessageCircle className="text-white text-2xl" />
        </div>
        <span className="text-white font-bold text-base tracking-wide">Talk@FCIT</span>
      </div>
      <button className="px-6 py-2.5 border-2 border-white text-white text-sm rounded-full hover:bg-white hover:text-black transition duration-300 font-bold shadow-md hover:shadow-lg">
        Contact Us
      </button>
    </nav>
  );
}