import { ShieldCheck, Link2, Scale, Lightbulb } from 'lucide-react';

export default function Values() {
  const values = [
    {
      icon: <ShieldCheck className="w-5 h-5 text-white" strokeWidth={2.5} />,
      title: "Authenticity",
      description: "Every student profile on our platform is reviewed and verified to ensure trust and transparency."
    },
    {
      icon: <Link2 className="w-5 h-5 text-white" strokeWidth={2.5} />,
      title: "Direct Connection",
      description: "We remove unnecessary intermediaries — allowing students and employers to connect and communicate directly."
    },
    {
      icon: <Scale className="w-5 h-5 text-white" strokeWidth={2.5} />,
      title: "Equal Opportunity",
      description: "Whether from a top university or a small town, every student deserves visibility and access."
    },
    {
      icon: <Lightbulb className="w-5 h-5 text-white" strokeWidth={2.5} />,
      title: "Innovation",
      description: "We constantly evolve our platform to make talent discovery faster, smarter, and more data-driven."
    }
  ];

  return (
    <section className="w-full bg-brand-beige py-20 px-6 md:px-12 text-center rounded-xl md:rounded-3xl max-w-7xl mx-auto my-12">
      <h2 className="text-2xl md:text-3xl font-bold text-brand-darkText mb-12 tracking-tight">What We Stand For</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-6">
        {values.map((v, idx) => (
          <div key={idx} className="flex flex-col items-center max-w-[280px] mx-auto">
            <div className="w-12 h-12 rounded-full bg-[#d0a747] flex items-center justify-center mb-4 shadow-sm">
              {v.icon}
            </div>
            <h3 className="font-bold text-[15px] text-brand-darkText mb-2">{v.title}</h3>
            <p className="text-[12px] text-brand-grayText font-medium leading-relaxed max-w-[220px]">
              {v.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
