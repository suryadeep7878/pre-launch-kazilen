
import React from 'react';

const reasonCards = [
  {
    title: 'Save Time',
    desc: 'No more calling around. Find available workers in seconds.',
    icon: 'schedule',
    iconBg: 'bg-blue-50 dark:bg-blue-900/20',
    iconColor: 'text-blue-600 dark:text-blue-400'
  },
  {
    title: 'Verified Workers',
    desc: 'Strict verification process for every pro on our platform.',
    icon: 'verified_user',
    iconBg: 'bg-green-50 dark:bg-green-900/20',
    iconColor: 'text-green-600 dark:text-green-400'
  },
  {
    title: 'Easy Booking',
    desc: 'Intuitive interface designed for a friction-free experience.',
    icon: 'touch_app',
    iconBg: 'bg-purple-50 dark:bg-purple-900/20',
    iconColor: 'text-purple-600 dark:text-purple-400'
  },
  {
    title: 'Secure & Reliable',
    desc: 'Your data and payments are protected with top-tier security.',
    icon: 'lock',
    iconBg: 'bg-orange-50 dark:bg-orange-900/20',
    iconColor: 'text-orange-600 dark:text-orange-400'
  }
];

export const Testimonials: React.FC = () => {
  return (
    <section className="py-24 px-6 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-black text-kazilen-blue dark:text-white">Why customers love us</h2>
          <p className="text-slate-500 dark:text-slate-400 text-lg max-w-2xl mx-auto">
            Experience the most reliable home service platform built for your convenience.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasonCards.map((card, idx) => (
            <div key={idx} className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm transition-all hover:shadow-lg">
              <div className={`${card.iconBg} ${card.iconColor} w-14 h-14 rounded-full flex items-center justify-center mb-6`}>
                <span className="material-symbols-outlined text-2xl">{card.icon}</span>
              </div>
              <h4 className="text-xl font-black text-kazilen-blue dark:text-white mb-3">{card.title}</h4>
              <p className="text-slate-500 dark:text-slate-400 leading-relaxed text-sm">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
