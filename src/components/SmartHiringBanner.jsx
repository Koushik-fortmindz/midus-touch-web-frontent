import { ArrowRight } from 'lucide-react';

export default function SmartHiringBanner() {
  return (
    <section className="w-full max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-20">
      <div className="bg-[#193224] rounded-[2rem] w-full p-8 md:p-16 flex flex-col md:flex-row items-center gap-12 shadow-xl relative overflow-hidden">
        
        {/* Decorative elements behind the image */}
        <div className="absolute top-1/2 left-1/4 w-[300px] h-[300px] bg-brand-gold/10 rounded-full blur-[80px] -translate-y-1/2 -z-0 pointer-events-none"></div>

        {/* Left Content / Logo Image */}
        <div className="w-full md:w-1/2 z-10">
           <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight leading-tight">
             Unlock Smart Hiring with <br className="hidden md:block"/>
             Midas Touch Membership
           </h2>
           <p className="text-gray-300 font-medium mb-12 max-w-[400px]">
             AI-powered precision meets human insight to bring you the best early-career professionals.
           </p>

           {/* Fake 3D logo representation for the "MO" gold circle */}
           <div className="w-[300px] h-[300px] rounded-full border border-brand-gold/20 flex items-center justify-center relative shadow-[0_0_50px_rgba(203,161,53,0.15)] mx-auto md:mx-0">
             <div className="absolute inset-0 rounded-full bg-gradient-to-br from-brand-gold/10 to-transparent"></div>
             {/* The large MO text stylized like the logo */}
             <div className="relative z-10 flex flex-col items-center">
                <span className="text-[120px] font-serif text-transparent bg-clip-text bg-gradient-to-b from-[#e8cf7a] via-[#cba135] to-[#8a681c] font-black italic tracking-tighter leading-none" style={{textShadow: "0px 4px 20px rgba(0,0,0,0.5)"}}>
                  MO
                </span>
                <span className="text-[#cba135] tracking-[0.3em] font-semibold text-xs mt-2 uppercase">Operations</span>
             </div>
           </div>
        </div>

        {/* Right Content */}
        <div className="w-full md:w-1/2 text-white z-10 flex flex-col gap-6 md:pl-12">
            <h3 className="text-2xl md:text-3xl font-bold tracking-tight leading-tight mb-4">
              Midas Touch isn't just a hiring platform—it's your recruitment engine.
            </h3>

            <div className="space-y-4">
               <p className="font-bold text-[15px]">
                 Access elite, pre-trained talent and AI-driven hiring tools—starting at just $299/month.
               </p>
               <p className="text-gray-300 text-sm leading-relaxed">
                 Our membership plans are designed to grow with your company—from fast access to fully managed recruitment. Every plan includes curated matches, expert oversight, and candidates ready to deliver from day one.
               </p>
            </div>

            <div className="mt-8">
               <button className="bg-[#b58f2f] hover:bg-[#a17d26] text-white px-8 py-3 rounded-lg font-bold flex items-center gap-2 transition-colors shadow-lg shadow-[#b58f2f]/20">
                 Browse talent <ArrowRight className="w-4 h-4 ml-1" />
               </button>
            </div>
        </div>
      </div>
    </section>
  );
}
