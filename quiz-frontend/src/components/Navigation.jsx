import { Link } from 'react-router-dom';
import { Settings, Home } from 'lucide-react';

export default function Navigation() {
  return (
    <nav className="p-4 flex justify-between items-center bg-memphis-white border-b-4 border-memphis-black sticky top-0 z-50">
      <Link to="/" className="flex items-center gap-2 text-xl font-bold heading neo-brutal px-3 py-1 bg-memphis-yellow">
        <Home size={20} /> QUIZ APP
      </Link>
      <Link to="/admin" className="flex items-center gap-2 font-bold bg-memphis-purple text-memphis-white px-4 py-2 neo-brutal">
        <Settings size={18} /> ADMIN
      </Link>
    </nav>
  );
}
