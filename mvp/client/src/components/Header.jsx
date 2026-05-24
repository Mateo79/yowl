import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { HiHome, HiCreditCard, HiUserCircle, HiLogout, HiLogin } from 'react-icons/hi';

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();

  if (location.pathname === '/login' || location.pathname === '/register') {
    return null;
  }

  const isAuthenticated = localStorage.getItem('isLoggedIn') === 'true';

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userData');
    navigate('/login', { replace: true });
  };

  return (
    <header className="flex justify-between items-center p-5 border-b border-neutral-200 bg-white sticky top-0 z-50">
      {/* Bouton Menu */}
      <Link
        to="/"
        className="flex flex-col items-center text-primary-600 hover:text-primary-700 transition-colors"
        aria-label="Accueil"
      >
        <HiHome size={24} />
        <span className="text-xs mt-1">Menu</span>
      </Link>

      {/* Logo */}
      <h1 className="text-8xl font-bold bg-gradient-to-r from-primary-600 to-primary-700 bg-clip-text text-transparent">
        ALIBI
      </h1>

      {/* Actions droite */}
      <div className="flex flex-col items-center">
        <Link
          to="/abonnement"
          className="flex flex-col items-center text-neutral-900 hover:text-primary-900 transition-colors"
          aria-label="Abonnement"
        >
          <HiCreditCard size={24} />
          <span className="text-xs mt-1">Abonnement</span>
        </Link>

        {isAuthenticated ? (
          <button
            onClick={handleLogout}
            className="mt-2 flex flex-col items-center text-danger hover:text-red-700 transition-colors"
            aria-label="Déconnexion"
          >
            <HiLogout size={20} />
            <span className="text-xs mt-1">Déco</span>
          </button>
        ) : (
          <Link
            to="/login"
            className="mt-2 flex flex-col items-center text-neutral-700 hover:text-primary-600 transition-colors"
            aria-label="Connexion"
          >
            <HiLogin size={20} />
            <span className="text-xs mt-1">Login</span>
          </Link>
        )}
      </div>
    </header>
  );
};

export default Header;