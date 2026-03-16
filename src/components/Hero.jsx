import { Search, Star } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="w-full max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-20 grid md:grid-cols-2 gap-12 items-center">
      {/* Left Content */}
      <div className="flex flex-col gap-6 z-10">
        <div className="inline-flex items-center gap-2 bg-yellow-50 text-brand-goldHover border border-yellow-100 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider w-fit">
          <span className="text-sm">🤝</span> Midas Touch Operations
        </div>
        
        <h1 className="text-[44px] md:text-[56px] font-bold tracking-tight text-brand-darkText leading-[1.1]">
          Your Private Pipeline to Trained, Career-Ready Talent.
        </h1>
        
        <p className="text-lg text-brand-grayText pr-12">
          Skip the Hiring Headaches—Get Pre-Vetted, Career-Ready Candidates Today! </p>

        <div className="relative mt-2">
          <div className="flex items-center bg-gray-50 border border-gray-200 rounded-lg p-1.5 pl-4 max-w-md shadow-sm focus-within:ring-2 ring-brand-gold/30 transition-shadow">
            <input 
              type="text" 
              placeholder="Search" 
              className="bg-transparent flex-1 outline-none text-brand-darkText font-medium placeholder-gray-400" 
            />
            <button className="bg-yellow-500 hover:bg-brand-gold Hover text-white p-2.5 rounded-md transition-colors flex items-center justify-center shadow-md">
              <Search className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold mt-1">
          <span className="text-brand-darkText">Suggestions:</span>
          {['UX Design', 'Graphic Designer', 'Python', 'Product Designer'].map(skill => (
            <span key={skill} className="px-3 py-1.5 rounded-full border border-gray-200 text-brand-grayText hover:bg-gray-50 cursor-pointer transition-colors shadow-sm bg-white">
              {skill}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-4 mt-6">
          <div className="flex -space-x-3">
            {[
               "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=facearea&facepad=2&w=100&h=100&q=80",
               "https://images.unsplash.com/photo-1544005313-94ddf0286df2?fit=facearea&facepad=2&w=100&h=100&q=80",
               "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?fit=facearea&facepad=2&w=100&h=100&q=80",
               "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?fit=facearea&facepad=2&w=100&h=100&q=80"
            ].map((img, i) => (
              <div key={i} className="w-10 h-10 rounded-full border-2 border-white overflow-hidden bg-gray-200 z-10" style={{ zIndex: 10 - i }}>
                 <img src={img} alt="User" />
              </div>
            ))}
          </div>
          <div className="flex flex-col">
            <div className="flex items-center text-brand-gold gap-0.5 mb-1">
              {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
            </div>
            <span className="text-[11px] font-bold text-brand-darkText">Rated 5/5 From Students & Companies Nationwide</span>
          </div>
        </div>
      </div>

      {/* Right Image Grid Composition */}
      <div className="relative w-full aspect-[4/5] max-w-[480px] mx-auto md:ml-auto md:mr-0 z-10 grid grid-cols-4 grid-rows-5 gap-3 md:gap-4 hidden md:grid">
         {/* Large Green (Col 1-2, Row 1-3) */}
         <div className="col-span-2 row-span-3 rounded-[1.5rem] overflow-hidden bg-[#73b58b] shadow-sm relative">
             <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=600&fit=crop&q=80" alt="Talent" className="w-full h-full object-cover mix-blend-overlay opacity-80" />
         </div>

         {/* Small Blue (Col 3, Row 1) */}
         <div className="col-span-1 row-span-1 col-start-3 row-start-1 rounded-xl md:rounded-2xl overflow-hidden relative shadow-sm">
             <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&fit=crop&q=80" alt="Talent" className="w-full h-full object-cover" />
         </div>

         {/* Light Green Shape (Col 4, Row 1) */}
         <div className="col-span-1 row-span-1 col-start-4 row-start-1 bg-[#c5e1c9] rounded-tr-full shadow-sm"></div>

         {/* Yellow Girl (Col 3, Row 2-3) */}
         <div className="col-span-1 row-span-2 col-start-3 row-start-2 rounded-xl md:rounded-2xl overflow-hidden relative shadow-sm">
             <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&fit=crop&q=80" alt="Talent" className="w-full h-full object-cover" />
         </div>

         {/* Dark Grey Shape (Col 4, Row 2) */}
         <div className="col-span-1 row-span-1 col-start-4 row-start-2 bg-[#2a2b2a] rounded-tl-full shadow-sm"></div>

         {/* Green Guy (Col 4, Row 3) */}
         <div className="col-span-1 row-span-1 col-start-4 row-start-3 rounded-xl md:rounded-2xl overflow-hidden relative shadow-sm">
             <img src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&fit=crop&q=80" alt="Talent" className="w-full h-full object-cover" />
         </div>

         {/* Small Dark Girl (Col 2, Row 4) */}
         <div className="col-span-1 row-span-1 col-start-2 row-start-4 rounded-xl md:rounded-2xl overflow-hidden relative shadow-sm">
             <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&fit=crop&q=80" alt="Talent" className="w-full h-full object-cover" />
         </div>

         {/* Orange Guy (Col 3, Row 4-5) */}
         <div className="col-span-1 row-span-2 col-start-3 row-start-4 rounded-xl md:rounded-2xl overflow-hidden relative shadow-sm bg-[#eb5e28]">
             <img src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&fit=crop&q=80" alt="Talent" className="w-full h-full object-cover mix-blend-overlay opacity-90" />
         </div>

         {/* Blueish Blonde Girl (Col 4, Row 4) */}
         <div className="col-span-1 row-span-1 col-start-4 row-start-4 rounded-xl md:rounded-2xl overflow-hidden relative shadow-sm">
             <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&fit=crop&q=80" alt="Talent" className="w-full h-full object-cover" />
         </div>

         {/* Pink Shape (Col 2, Row 5) */}
         <div className="col-span-1 row-span-1 col-start-2 row-start-5 bg-[#f3d0d6] rounded-bl-full shadow-sm"></div>
      </div>
    </section>
  );
}
