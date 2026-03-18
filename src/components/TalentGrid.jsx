import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function TalentGrid() {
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
    }
  ];

  return (
    <section className="w-full max-w-7xl mx-auto px-6 md:px-12 py-20 pb-32">
      <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-6">
        <div>
          <h2 className="text-3xl md:text-[40px] font-bold text-brand-darkText mb-3 tracking-tight">Meet Our Vetted Talent, Ready to Join Your Team</h2>
          <p className="text-brand-grayText font-medium">From Product Designers to Analysts, our candidates are trained, screened, and available to help your business grow—today.</p>
        </div>
        <Link to="/browse" className="bg-brand-gold hover:bg-brand-goldHover text-white px-6 py-2.5 rounded-lg font-semibold flex items-center gap-2 transition-colors whitespace-nowrap shadow-sm">
          Browse talent  <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {talents.map((t, idx) => (
          <div key={idx} className="group cursor-pointer">
            <div className="rounded-2xl overflow-hidden mb-4 relative h-[380px] bg-gray-100 shadow-sm transition-transform group-hover:scale-[1.02] group-hover:shadow-lg">
              <img src={t.image} alt={t.name} className="w-full h-full object-cover" />
              {/* Vetted badge */}
            </div>
            <div className="px-1">
              <h3 className="text-lg font-bold text-brand-darkText flex items-center gap-1.5">
                {t.name}
                <svg className="w-4 h-4 text-brand-gold" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
              </h3>
              <p className="text-xs text-gray-500 font-medium mt-1 mb-2">
                {t.role} • {t.location} • <span className="text-green-600">{t.status}</span>
              </p>
              <div className="font-bold text-xl text-brand-darkText">
                {t.rate} <span className="text-sm font-normal text-gray-500">/ hr</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Pagination / Arrows */}
      <div className="flex justify-center mt-10 gap-4">
        <button className="w-10 h-10 rounded-md bg-yellow-100 hover:bg-yellow-200 text-brand-goldHover flex items-center justify-center transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
        </button>
        <button className="w-10 h-10 rounded-md bg-brand-gold hover:bg-brand-goldHover text-white flex items-center justify-center shadow-md transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
        </button>
      </div>
    </section>
  );
}
