import { Search, ShoppingBag, User } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="w-full bg-white border-b border-gray-100 py-4 px-6 md:px-12 flex items-center justify-between sticky top-0 z-50">
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-2 cursor-pointer">
          {/* Logo Placeholder */}
          <div className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center bg-white shadow-sm overflow-hidden">
             <div className="text-brand-gold font-serif italic text-2xl font-bold tracking-tighter leading-none" style={{textShadow: "1px 1px 2px rgba(0,0,0,0.2)"}}>M</div>
          </div>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-brand-darkText">
          <a href="#" className="text-brand-goldHover border-b border-brand-goldHover pb-1">Home</a>
          <a href="#" className="hover:text-brand-gold transition-colors pb-1">Browse Talent</a>
          <a href="#" className="hover:text-brand-gold transition-colors pb-1">Membership Plan</a>
          <a href="#" className="hover:text-brand-gold transition-colors flex items-center gap-1 pb-1">
            All Pages <span className="text-xs text-gray-400">▼</span>
          </a>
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
