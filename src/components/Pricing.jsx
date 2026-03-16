import { Check } from 'lucide-react';

export default function Pricing() {
  return (
    <section className="w-full bg-brand-beige py-24 px-6 md:px-12 bg-opacity-50">
      <div className="max-w-6xl mx-auto">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-[40px] font-bold text-brand-darkText mb-4 tracking-tight">
            Flexible Plans for Every Hiring Need
          </h2>
          <p className="text-brand-grayText font-medium text-sm mb-10 max-w-2xl mx-auto leading-relaxed">
            We'll match you to the right plan, introduce vetted talent, and help you build a stronger hiring pipeline. All plans include AI-matching, trained candidates, and a 1-year hire commitment.
          </p>

          <div className="inline-flex bg-white/60 border border-brand-gold/30 rounded-lg p-1 relative shadow-sm">
            <button className="px-8 py-2 rounded-md bg-brand-gold text-white font-bold text-sm shadow-md transition-colors">Monthly</button>
            <button className="px-8 py-2 rounded-md text-brand-darkText hover:text-brand-gold font-bold text-sm transition-colors">Yearly</button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Plan: Basic Access */}
          <PricingCard
             title="Basic Access"
             price="299"
             features={[
               "Up to 5 vetted candidates/month",
               "Self-managed recruitment",
               "AI job-matching insights"
             ]}
          />

          {/* Plan: Growth Access */}
          <PricingCard
             title="Growth Access"
             price="499"
             features={[
               "Up to 10 vetted candidates/month",
               "Onboarding assistance for selected hires",
               "Priority access to career-ready graduates"
             ]}
             highlightedFeatures="All from Basic Access and:"
          />

          {/* Plan: Premium Access */}
          <PricingCard
             title="Premium Access"
             price="999"
             features={[
               "Unlimited candidate access",
               "Dedicated Talent Consultant",
               "Performance analytics & personalized reporting"
             ]}
             highlightedFeatures="All from Growth Access and:"
          />

          {/* Plan: Enterprise Access (Highlighted) */}
          <PricingCard
             title="Enterprise Access"
             price="5000"
             isHighlighted={true}
             features={[
               "Fully managed AI-augmented hiring system",
               "Dedicated Recruitment Team",
               "Exclusive recruitment event access"
             ]}
             highlightedFeatures="All from Premium Access and:"
             ctaText="Contact Sales"
          />

        </div>
      </div>
    </section>
  );
}

function PricingCard({ title, price, features = [], isHighlighted = false, highlightedFeatures = "Features included:", ctaText = "I want this!" }) {
  const cardBg = isHighlighted ? "bg-[#dcae43] text-brand-darkText shadow-xl scale-[1.02] border border-brand-goldHover z-10" : "bg-white text-brand-darkText shadow-sm border border-gray-100";
  const btnBg = isHighlighted ? "bg-white text-brand-darkText hover:bg-gray-50 border border-gray-200" : "bg-[#fcf7e6] text-[#b58f2f] hover:bg-[#f6ebcc] font-bold";
  
  return (
    <div className={`rounded-xl p-8 flex flex-col h-full transition-transform ${cardBg}`}>
      <h3 className="font-bold text-sm mb-6">{title}</h3>
      <div className="mb-6 flex items-baseline gap-1">
        <span className="text-4xl font-black tracking-tight">${price}</span>
        <span className="text-sm font-semibold opacity-70">/ month</span>
      </div>

      <div className="flex-1">
        <p className="text-xs font-bold mb-4">{highlightedFeatures}</p>
        <ul className="space-y-4 mb-8">
          {features.map((feature, idx) => (
            <li key={idx} className="flex gap-3 text-sm font-medium items-start">
               <span className={`mt-0.5 rounded-full p-0.5 flex-shrink-0 ${isHighlighted ? "bg-brand-darkText text-white" : "bg-gray-100 text-brand-darkText"}`}>
                 <Check className="w-3 h-3" strokeWidth={3} />
               </span>
               <span className="leading-snug">{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <button className={`w-full py-3 rounded-lg text-sm font-bold transition-colors shadow-sm ${btnBg}`}>
        {ctaText}
      </button>
    </div>
  );
}
