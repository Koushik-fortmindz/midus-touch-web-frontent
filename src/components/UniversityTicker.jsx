export default function UniversityTicker() {
  const logos = [
    { name: 'UCSB', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/UC_Santa_Barbara_Seal.svg/1200px-UC_Santa_Barbara_Seal.svg.png' },
    { name: 'UC Riverside', url: 'https://upload.wikimedia.org/wikipedia/en/thumb/0/00/UC_Riverside_seal.svg/1200px-UC_Riverside_seal.svg.png' },
    { name: 'UCSD', url: 'https://upload.wikimedia.org/wikipedia/en/thumb/d/d4/UC_San_Diego_Seal.svg/1200px-UC_San_Diego_Seal.svg.png' },
    { name: 'UC Davis', url: 'https://upload.wikimedia.org/wikipedia/en/thumb/6/67/UC_Davis_seal.svg/1200px-UC_Davis_seal.svg.png' },
    { name: 'Pepperdine', url: 'https://upload.wikimedia.org/wikipedia/en/thumb/2/22/Pepperdine_University_seal.svg/1200px-Pepperdine_University_seal.svg.png' },
    { name: 'SDSU', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/San_Diego_State_University_seal.svg/1200px-San_Diego_State_University_seal.svg.png' },
    { name: 'UCLA', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/UCLA_Bruins_logo.svg/200px-UCLA_Bruins_logo.svg.png' },
    { name: 'Cal', url: 'https://upload.wikimedia.org/wikipedia/commons/4/43/Cal_logo.svg' },
    { name: 'Stanford', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Stanford_Cardinal_logo.svg/200px-Stanford_Cardinal_logo.svg.png' },
    { name: 'Texas', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/Texas_Longhorns_logo.svg/200px-Texas_Longhorns_logo.svg.png' },
  ];

  return (
    <div className="w-full bg-white border-y border-gray-100 py-10 overflow-hidden">
      <div className="flex w-fit whitespace-nowrap animate-[scroll_40s_linear_infinite]">
        {/* Double the array for seamless scrolling */}
        {[...logos, ...logos].map((logo, idx) => (
          <div key={idx} className="flex-shrink-0 mx-12 flex items-center justify-center opacity-60 hover:opacity-100 grayscale hover:grayscale-0 transition-all cursor-pointer">
            {/* We will just use stylized text since we don't have exactly the image logos to prevent broken links or weird crops */}
            <span className="text-xl font-bold text-gray-800 tracking-tighter">{logo.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
