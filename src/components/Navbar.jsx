import { Search, ShoppingBag } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();
  const isBrowse = location.pathname === '/browse';

  return (
    <nav className="w-full bg-white border-b border-gray-100 py-4 px-6 md:px-12 flex items-center justify-between sticky top-0 z-50">
      <div className="flex items-center gap-8">
        <Link to="/" className="flex items-center gap-2 cursor-pointer">
          {/* Logo Placeholder */}
          <div className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center bg-white shadow-sm overflow-hidden">
             <div className="text-brand-gold font-serif italic text-2xl font-bold tracking-tighter leading-none" style={{textShadow: "1px 1px 2px rgba(0,0,0,0.2)"}}>M</div>
          </div>
        </Link>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-brand-darkText">
          <Link to="/" className={`${!isBrowse && location.pathname !== '/about' && location.pathname !== '/membership' && location.pathname !== '/contact' ? "text-brand-goldHover border-b border-brand-goldHover" : "hover:text-brand-goldHover transition-colors"} pb-1`}>Home</Link>
          <Link to="/browse" className={`${isBrowse ? "text-brand-goldHover border-b border-brand-goldHover" : "hover:text-brand-gold transition-colors"} pb-1`}>Browse Talent</Link>
          <Link to="/membership" className={`${location.pathname === '/membership' ? "text-brand-goldHover border-b border-brand-goldHover" : "hover:text-brand-gold transition-colors"} pb-1`}>Membership Plan</Link>
          <div className="relative group cursor-pointer pb-1">
             <div className={`flex items-center gap-1 hover:text-brand-gold transition-colors ${location.pathname === '/about' || location.pathname === '/contact' ? 'text-brand-goldHover' : ''}`}>
               All Pages <span className="text-[10px] text-gray-400">▼</span>
             </div>
             <div className="absolute top-full left-0 w-40 bg-white border border-gray-100 shadow-xl rounded-lg py-2 mt-2 opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all pointer-events-none group-hover:pointer-events-auto z-50">
               <Link to="/about" className={`block px-4 py-2 hover:bg-gray-50 transition-colors ${location.pathname === '/about' ? 'text-brand-gold' : 'text-brand-grayText'}`}>About Us</Link>
               <Link to="/contact" className={`block px-4 py-2 hover:bg-gray-50 transition-colors ${location.pathname === '/contact' ? 'text-brand-gold' : 'text-brand-grayText'}`}>Contact Us</Link>
             </div>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 hover:bg-gray-50 rounded-full transition-colors">
          <Search className="w-5 h-5 text-gray-700" strokeWidth={2.5} />
        </button>
        <button className="p-2 hover:bg-gray-50 rounded-full transition-colors relative">
          <ShoppingBag className="w-5 h-5 text-gray-700" strokeWidth={2.5} />
          {/* Optional notification dot for cart */}
        </button>
        <button className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-full border border-gray-200 hover:bg-gray-50 transition-colors ml-2">
           <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden">
             <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=100&h=100&q=80" alt="Profile" className="w-full h-full object-cover" />
           </div>
           <span className="text-[10px] text-gray-400 ml-1">▼</span>
        </button>
      </div>
    </nav>
  );
}
