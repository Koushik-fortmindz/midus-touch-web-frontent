import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function Testimonial() {
  return (
    <section className="w-full max-w-5xl mx-auto px-6 md:px-12 py-24 text-center">
      <h2 className="text-3xl md:text-[40px] font-bold text-brand-darkText mb-4 tracking-tight">
        Trusted by Hiring Teams Nationwide
      </h2>
      <p className="text-brand-grayText font-medium text-sm mb-12">
        What Our Clients Are Saying
      </p>

      <div className="flex flex-col items-center">
        <div className="w-16 h-16 rounded-full overflow-hidden mb-4 border-2 border-white shadow-md">
           <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&q=80" alt="Taylor R." className="w-full h-full object-cover" />
        </div>
        
        <h4 className="font-bold text-brand-darkText text-sm mb-0.5">Taylor R.</h4>
        <p className="text-[11px] text-gray-400 mb-8 uppercase tracking-wider font-semibold">Director of Operations</p>

        <div className="relative w-full max-w-3xl">
           <button className="absolute left-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-md bg-yellow-100 hover:bg-yellow-200 text-brand-goldHover flex items-center justify-center transition-colors shadow-sm hidden md:flex">
             <ArrowLeft className="w-5 h-5" />
           </button>
           
           <h3 className="text-2xl md:text-3xl font-bold text-brand-darkText leading-tight px-0 md:px-16" style={{textWrap: "balance"}}>
             "We stopped using job boards after joining Midas Touch. The hires we've made here have been our best yet."
           </h3>

           <button className="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-md bg-brand-gold hover:bg-brand-goldHover text-white flex items-center justify-center transition-colors shadow-md hidden md:flex">
             <ArrowRight className="w-5 h-5" />
           </button>
        </div>

        {/* Mobile navigation controls */}
        <div className="flex md:hidden justify-center mt-10 gap-4">
          <button className="w-10 h-10 rounded-md bg-yellow-100 hover:bg-yellow-200 text-brand-goldHover flex items-center justify-center transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <button className="w-10 h-10 rounded-md bg-brand-gold hover:bg-brand-goldHover text-white flex items-center justify-center shadow-md transition-colors">
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
