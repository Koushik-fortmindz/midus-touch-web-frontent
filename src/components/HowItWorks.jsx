export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Students Create Verified Profiles",
      description: "Students sign up, fill in their academic details, skills, projects, and upload their résumé. Each profile goes through a quick review before it becomes visible to employers."
    },
    {
      number: "02",
      title: "Employers Browse & Filter Talent",
      description: "Employers explore verified student profiles using smart filters — by skills, GPA, location, or university — to find the right candidates instantly."
    },
    {
      number: "03",
      title: "Subscribe to Unlock Full Access",
      description: "Employers upgrade their plan to unlock résumé downloads, direct messaging, and contact details for selected students."
    },
    {
      number: "04",
      title: "Connect & Hire",
      description: "Once subscribed, employers can message students directly, set up interviews, and finalize hires — all within the platform."
    }
  ];

  return (
    <section className="w-full max-w-6xl mx-auto px-6 md:px-12 py-24">
      <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
        
        {/* Left: Titles */}
        <div className="lg:w-1/3 pt-4">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-darkText mb-6 tracking-tight">How It Works</h2>
          <p className="text-[13px] md:text-sm text-brand-grayText font-medium leading-relaxed max-w-md">
            We've designed a straightforward process that connects verified students with hiring employers — no lengthy applications, no scattered job boards, just direct, data-driven connections.
          </p>
        </div>

        {/* Right: Steps (Timeline) */}
        <div className="lg:w-2/3 relative">
          
          {/* Vertical Dashed Line */}
          <div className="absolute left-6 md:left-8 top-8 bottom-12 w-[2px] border-l-2 border-dashed border-[#e6d5a1] -z-10"></div>

          <div className="space-y-12">
            {steps.map((step, idx) => (
              <div key={idx} className="flex gap-6 md:gap-8 items-start relative bg-white">
                
                {/* Number Circle */}
                <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-[#fdf3da] border border-[#f3e1b0] flex-shrink-0 flex items-center justify-center font-bold text-xl md:text-2xl text-brand-darkText shadow-sm relative z-10">
                  {step.number}
                </div>

                {/* Content */}
                <div className="pt-2 md:pt-4 bg-white px-2">
                  <h3 className="font-bold text-base md:text-[17px] text-brand-darkText mb-2">
                    {step.title}
                  </h3>
                  <p className="text-[13px] text-brand-grayText font-medium leading-relaxed max-w-lg">
                    {step.description}
                  </p>
                </div>

              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
