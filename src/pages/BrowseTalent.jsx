import { useState } from 'react';
import { Search, ChevronDown } from 'lucide-react';

export default function BrowseTalent() {
  const [searchQuery, setSearchQuery] = useState('');

  const talents = [
    {
      name: 'First Last',
      role: 'Product designer',
      location: 'San Francisco',
      status: 'Available',
      rate: '$35',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&h=600&fit=crop&q=80'
    },
    {
      name: 'Sally Sue',
      role: 'Product designer',
      location: 'San Francisco',
      status: 'Available',
      rate: '$35',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=600&fit=crop&q=80'
    },
    {
      name: 'Tara Smith',
      role: 'Product designer',
      location: 'San Francisco',
      status: 'Available',
      rate: '$35',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&h=600&fit=crop&q=80'
    },
    {
      name: 'Tommy Jones',
      role: 'Product designer',
      location: 'San Francisco',
      status: 'Available',
      rate: '$35',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=500&h=600&fit=crop&q=80'
    },
    {
      name: 'Gianna Lanister',
      role: 'Product designer',
      location: 'San Francisco',
      status: 'Available',
      rate: '$35',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&h=600&fit=crop&q=80'
    },
    {
      name: 'Marcus Aurelius',
      role: 'UX researcher',
      location: 'New York',
      status: 'Available',
      rate: '$40',
      image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=500&h=600&fit=crop&q=80'
    },
    {
      name: 'Ava Chen',
      role: 'Visual designer',
      location: 'Toronto',
      status: 'Unavailable',
      rate: '$30',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&h=600&fit=crop&q=80'
    },
    {
      name: 'Liam Smith',
      role: 'Interaction designer',
      location: 'London',
      status: 'Available',
      rate: '$45',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500&h=600&fit=crop&q=80'
    }
  ];

  return (
    <div className="w-full bg-white min-h-screen">
      
      {/* Search Header Section */}
      <section className="w-full bg-white border-b border-blue-500 py-16 px-6 md:px-12 text-center shadow-sm">
        <h1 className="text-3xl md:text-4xl font-bold text-brand-darkText mb-3 tracking-tight">
          Explore Our Global Talent Pool
        </h1>
        <p className="text-brand-grayText font-medium text-sm mb-10">
          Discover pre-vetted, job-ready candidates across design, tech, and business roles.
        </p>

        <div className="max-w-2xl mx-auto mb-8">
          <div className="flex items-center bg-gray-50 border border-gray-200 rounded-lg p-1.5 pl-4 shadow-inner focus-within:ring-2 ring-brand-gold/30 transition-shadow">
            <input 
              type="text" 
              placeholder="Search by name or skill" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent flex-1 outline-none text-brand-darkText font-medium placeholder-gray-400" 
            />
            <button className="bg-brand-gold hover:bg-brand-goldHover text-white p-2 md:px-8 rounded-md transition-colors flex items-center justify-center shadow-sm font-semibold">
              <Search className="w-5 h-5 mx-auto md:hidden" />
              <span className="hidden md:block">Search</span>
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-center gap-4 text-sm font-semibold text-brand-darkText">
          <FilterDropdown label="Product Designer" active />
          <FilterDropdown label="GPA" />
          <FilterDropdown label="School" />
          <FilterDropdown label="Location" />
          <div className="flex-1 min-w-[20px]"></div>
          <FilterDropdown label="Recently Added" align="right" />
        </div>
      </section>

      {/* Talent Grid Section */}
      <section className="w-full max-w-7xl mx-auto px-6 md:px-12 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 gap-y-12">
          {talents.map((t, idx) => (
            <div key={idx} className="group cursor-pointer">
              <div className="rounded-2xl overflow-hidden mb-4 relative h-[380px] bg-gray-100 shadow-sm transition-transform group-hover:scale-[1.02] group-hover:shadow-lg">
                <img src={t.image} alt={t.name} className="w-full h-full object-cover" />
              </div>
              <div className="px-1">
                <h3 className="text-lg font-bold text-brand-darkText flex items-center gap-1.5">
                  {t.name}
                  <svg className="w-4 h-4 text-brand-gold" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
                </h3>
                <p className="text-[11px] text-gray-500 font-medium mt-1 mb-2">
                  {t.role} • {t.location} • <span className={t.status === 'Available' ? 'text-green-600' : 'text-red-500'}>{t.status}</span>
                </p>
                <div className="font-bold text-xl text-brand-darkText">
                  {t.rate} <span className="text-sm font-normal text-gray-500">/ hr</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Pagination */}
        <div className="flex justify-center mt-16 gap-2">
           <button className="w-10 h-10 rounded-md bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 flex items-center justify-center transition-colors font-medium text-sm">
             Prev
           </button>
           <button className="w-10 h-10 rounded-md bg-brand-gold text-white flex items-center justify-center shadow-md transition-colors font-bold text-sm">
             1
           </button>
           <button className="w-10 h-10 rounded-md bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 flex items-center justify-center transition-colors font-medium text-sm">
             2
           </button>
           <button className="w-10 h-10 rounded-md bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 flex items-center justify-center transition-colors font-medium text-sm">
             ...
           </button>
           <button className="w-10 h-10 rounded-md bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 flex items-center justify-center transition-colors font-medium text-sm">
             Next
           </button>
        </div>
      </section>
    </div>
  );
}

function FilterDropdown({ label, active, align = "left" }) {
  return (
    <button className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs transition-colors shadow-sm ${active ? 'bg-[#fcf3d9] text-brand-darkText border border-brand-gold/20' : 'bg-[#faf6ea] text-brand-darkText border border-transparent hover:bg-[#fcf3d9]'}`}>
      {label} <ChevronDown className="w-3.5 h-3.5 opacity-70" />
    </button>
  );
}
