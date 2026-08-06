import React from 'react';
import { 
  Building2, 
  Globe2, 
  Cpu, 
  Layers, 
  Grid3X3, 
  Cloud 
} from 'lucide-react';

export default function BrandLogosBar({ teamType = 'MARKETING' }) {
  const logos = [
    { name: 'Acme Corp', icon: Building2, weight: 'font-extrabold' },
    { name: 'techwave', icon: Globe2, weight: 'font-semibold font-mono text-lowercase' },
    { name: 'innovateX', icon: Grid3X3, weight: 'font-medium tracking-tight' },
    { name: 'Globalify', icon: Cpu, weight: 'font-semibold' },
    { name: 'NextGen', icon: Layers, weight: 'font-bold tracking-wide' },
    { name: 'CloudSoft', icon: Cloud, weight: 'font-medium' }
  ];

  return (
    <section className="border-t border-slate-100 bg-white py-12">
      <div className="mx-auto max-w-7xl px-6">
        <p className="text-center text-xs font-bold uppercase tracking-[0.22em] text-slate-400 mb-8">
          TRUSTED BY {teamType} TEAMS AT
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-14 lg:gap-16 opacity-75">
          {logos.map((logo) => {
            const Icon = logo.icon;
            return (
              <div key={logo.name} className="flex items-center gap-2 text-slate-700 hover:text-blue-600 transition-colors">
                <Icon className="h-6 w-6 text-slate-700" strokeWidth={2} />
                <span className={`text-lg md:text-xl font-display ${logo.weight} text-slate-800`}>
                  {logo.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
