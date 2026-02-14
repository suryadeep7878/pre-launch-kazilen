
import React from 'react';

const features = [
  {
    title: 'Find Trusted Helpers',
    desc: 'Browse through hundreds of high-rated professionals in your immediate neighborhood.',
    icon: 'person_search'
  },
  {
    title: 'Book Services Easily',
    desc: 'Schedule your appointment in under 60 seconds with our seamless booking engine.',
    icon: 'calendar_month'
  },
  {
    title: 'Affordable Pricing',
    desc: 'Upfront pricing with no hidden fees. Get professional results that fit your budget.',
    icon: 'payments'
  }
];

export const Features: React.FC = () => {
  return (
    <section className="py-24 px-6 bg-white dark:bg-slate-900 border-t border-slate-50 dark:border-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-16">
        {features.map((f, i) => (
          <div key={i} className="text-center group">
            <div className="w-20 h-20 bg-slate-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center mx-auto mb-8 transition-colors group-hover:bg-kazilen-blue group-hover:text-white dark:group-hover:bg-kazilen-accent text-kazilen-blue dark:text-white">
              <span className="material-symbols-outlined text-4xl">{f.icon}</span>
            </div>
            <h3 className="text-2xl font-black text-kazilen-blue dark:text-white mb-4">{f.title}</h3>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
