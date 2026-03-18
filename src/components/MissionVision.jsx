export default function MissionVision() {
  return (
    <section className="w-full relative py-24 px-6 md:px-12 overflow-hidden bg-brand-beige/30">
      {/* Decorative background lines/waves could go here if needed. 
          Assuming a clean white background with subtle lines based on the screenshot */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{
        backgroundImage: 'repeating-linear-gradient(45deg, #000 0, #000 1px, transparent 1px, transparent 10px)'
      }}></div>

      <div className="max-w-3xl mx-auto text-center relative z-10 space-y-24">
        
        {/* Mission */}
        <div>
          <h2 className="text-2xl font-bold text-brand-darkText mb-6">Our Mission</h2>
          <p className="text-xl md:text-[22px] text-brand-grayText leading-relaxed">
            To simplify early-career hiring by connecting ambitious students with great employers — through verified profiles, smart recommendations, and direct access without barriers.
          </p>
        </div>

        {/* Vision */}
        <div>
          <h2 className="text-2xl font-bold text-brand-darkText mb-6">Our Vision</h2>
          <p className="text-xl md:text-[22px] text-brand-grayText leading-relaxed">
            To create a world where every student has equal access to meaningful career opportunities, and every employer can discover great talent without complexity.
          </p>
        </div>

      </div>
    </section>
  );
}
