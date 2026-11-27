import { Link, useLocation } from 'react-router-dom';
import { Button } from './ui/button';
import safespeakLogo from '@/assets/safespeak-logo-new.png';

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="sticky top-0 z-50 border-b bg-white/90 backdrop-blur-lg border-slate-200">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <img src={safespeakLogo} alt="SafeSpeak" className="h-10 w-auto object-contain" />
          <span className="font-bold text-slate-800 text-sm tracking-tight hidden sm:inline">SafeSpeak</span>
        </Link>

        {/* Ecosystem Role Switcher Links */}
        <div className="hidden md:flex items-center gap-3 text-xs">
          <Link
            to="/app"
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
              location.pathname === '/app'
                ? 'bg-emerald-700 text-white shadow-sm'
                : 'text-slate-600 hover:text-emerald-700 hover:bg-emerald-50'
            }`}
          >
            🧒 Child App (5 Tabs)
          </Link>
          <Link
            to="/counselor"
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
              location.pathname === '/counselor'
                ? 'bg-emerald-700 text-white shadow-sm'
                : 'text-slate-600 hover:text-emerald-700 hover:bg-emerald-50'
            }`}
          >
            🧑‍⚕️ Counselor Portal
          </Link>
          <Link
            to="/case-portal"
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
              location.pathname === '/case-portal'
                ? 'bg-blue-700 text-white shadow-sm'
                : 'text-slate-600 hover:text-blue-700 hover:bg-blue-50'
            }`}
          >
            🏛️ Case Authority
          </Link>
          <Link
            to="/report"
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
              location.pathname === '/report' || location.pathname === '/booth'
                ? 'bg-purple-700 text-white shadow-sm'
                : 'text-slate-600 hover:text-purple-700 hover:bg-purple-50'
            }`}
          >
            📞 Voice Booth
          </Link>
          <Link
            to="/admin"
            className="text-slate-400 hover:text-slate-700 px-2 py-1 font-medium"
          >
            ⚙️ Admin
          </Link>
        </div>

        {/* Mobile Quick Action */}
        <div className="md:hidden flex items-center gap-2">
          <Link to="/app">
            <Button size="sm" className="bg-emerald-700 hover:bg-emerald-800 text-white text-xs px-2.5">
              🧒 Child App
            </Button>
          </Link>
          <Link to="/report">
            <Button size="sm" variant="outline" className="text-xs px-2">
              📞 Booth
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
