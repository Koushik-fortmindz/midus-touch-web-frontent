export default function AboutHeader() {
  return (
    <section className="w-full max-w-6xl mx-auto px-6 md:px-12 py-8 mt-4">
      <div className="w-full h-[360px] md:h-[480px] rounded-[2rem] overflow-hidden relative shadow-lg">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&h=800&fit=crop&q=80" 
            alt="Students and Employers" 
            className="w-full h-full object-cover"
          />
          {/* Dark overlay for text readability */}
          <div className="absolute inset-0 bg-black/50"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 w-full h-full flex flex-col items-center justify-center text-center px-6">
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-6 max-w-3xl leading-tight tracking-tight drop-shadow-md">
            Bridging the Gap Between<br className="hidden md:block" />
            Students and Employers
          </h1>
          <p className="text-gray-200 font-medium text-sm md:text-base max-w-2xl mb-8 leading-relaxed drop-shadow">
            We're redefining how students begin their careers and how employers discover fresh,<br className="hidden md:block"/>
            motivated talent — through one transparent, verified, and intelligent platform.
          </p>
          <button className="bg-brand-gold hover:bg-brand-goldHover text-white px-8 py-3 rounded-lg font-bold transition-colors shadow-lg">
            Join the Network
          </button>
        </div>
      </div>
    </section>
  );
}
