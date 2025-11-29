// src/components/Footer.jsx (SHARED - All features use this)

export default function Footer() {
  return (
    <footer className="flex justify-between items-center px-8 py-4 text-sm text-gray-500 backdrop-blur-sm border-t border-gray-700/30">
      <div className="flex gap-2">
        <a href="#" className="hover:text-gray-300 transition font-medium">
          Terms & Conditions
        </a>
        <span>•</span>
        <a href="#" className="hover:text-gray-300 transition font-medium">
          Privacy Policy
        </a>
      </div>
      <div className="font-medium">© 2025 Talk@FCIT</div>
    </footer>
  );
}