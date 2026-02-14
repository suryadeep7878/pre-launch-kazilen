
import React from 'react';

const steps = [
  {
    step: 'STEP 1',
    title: 'Select a Service',
    description: 'Search for a plumber, cleaner, or electrician in your area.',
    icon: 'search',
    bgColor: 'bg-blue-50 dark:bg-blue-900/20',
    iconColor: 'text-blue-600 dark:text-blue-400'
  },
  {
    step: 'STEP 2',
    title: 'Book Instantly',
    description: 'Choose a time slot that works for you and get matched with a verified pro.',
    icon: 'calendar_today',
    bgColor: 'bg-blue-50 dark:bg-blue-900/20',
    iconColor: 'text-blue-600 dark:text-blue-400'
  },
  {
    step: 'STEP 3',
    title: 'Sit Back & Relax',
    description: 'Your professional arrives on time and gets the job done right.',
    icon: 'sentiment_satisfied',
    bgColor: 'bg-blue-50 dark:bg-blue-900/20',
    iconColor: 'text-blue-600 dark:text-blue-400'
  }
];

export const Process: React.FC = () => {
  return (
    <section className="py-24 px-6 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-black text-kazilen-blue dark:text-white">
            Getting help is as easy as 1-2-3
          </h2>
          <div className="w-24 h-1.5 bg-kazilen-accent mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {steps.map((item, idx) => (
            <div key={idx} className="flex flex-col items-center text-center group">
              <div className={`${item.bgColor} ${item.iconColor} w-24 h-24 rounded-full flex items-center justify-center mb-8 border border-blue-100/50 dark:border-blue-900/30 shadow-sm transition-transform duration-300 group-hover:scale-110`}>
                <span className="material-symbols-outlined text-4xl">{item.icon}</span>
              </div>
              <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm transition-all hover:shadow-xl hover:-translate-y-1 w-full max-w-sm">
                <span className="inline-block px-3 py-1 bg-kazilen-accent/10 text-kazilen-accent text-xs font-bold rounded-full mb-4 tracking-wider">
                  {item.step}
                </span>
                <h3 className="text-2xl font-black text-kazilen-blue dark:text-white mb-3">{item.title}</h3>
                <p className="text-slate-500 dark:text-slate-400 leading-relaxed text-sm">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
