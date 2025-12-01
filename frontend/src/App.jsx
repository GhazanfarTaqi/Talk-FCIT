// src/App.jsx

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AuthPage from './feature/auth/pages/AuthPage';
// Navbar and Footer imported inside AuthPage, not here

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AuthPage />} />
        <Route path="/auth" element={<AuthPage />} />
      </Routes>
    </BrowserRouter>
  );
}