
import React from 'react';

const benefits = [
  { title: 'Daily Service Leads', desc: 'Steady stream of local work requests right to your phone.' },
  { title: 'Increased Earnings', desc: 'Competitive rates and direct payouts for every completed job.' },
  { title: 'Visibility', desc: 'Stand out in your local area with professional profiles.' },
  { title: 'Simple Listing', desc: 'Easy-to-use dashboard to manage your services and availability.' }
];

export const WorkerCTA: React.FC = () => {
  return (
    <section className="py-24 px-6 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 mb-16">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-black text-kazilen-blue dark:text-white leading-tight">
              Grow Your Business <br />with Kazilen
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-xl">
              Are you a professional worker? Join our network of experts.
            </p>
          </div>
          <button className="px-10 py-4 bg-kazilen-blue dark:bg-kazilen-accent dark:text-kazilen-blue text-white font-bold rounded-xl hover:bg-slate-800 dark:hover:bg-white transition-all active:scale-95 shadow-xl shadow-kazilen-blue/10">
            Apply as a Professional
          </button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((b, i) => (
            <div key={i} className="bg-slate-50 dark:bg-slate-800 p-8 rounded-2xl border border-slate-100 dark:border-slate-700 group transition-colors hover:bg-white dark:hover:bg-slate-700 hover:border-kazilen-accent/30">
              <h4 className="text-xl font-bold text-kazilen-blue dark:text-white mb-3 group-hover:text-kazilen-accent transition-colors">
                {b.title}
              </h4>
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
