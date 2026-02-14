
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-slate-900 py-16 px-6 border-t border-slate-100 dark:border-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex items-center gap-2">
            <img src="/logo.png" alt="Kazilen" className="h-8" />
          </div>

          <div className="flex flex-wrap justify-center gap-8 md:gap-12 text-sm font-bold text-slate-500 dark:text-slate-400">
            <a href="#" className="hover:text-kazilen-accent transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-kazilen-accent transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-kazilen-accent transition-colors">Support</a>
            <a href="#" className="hover:text-kazilen-accent transition-colors">Safety</a>
          </div>

          <p className="text-slate-400 dark:text-slate-500 text-sm font-medium">
            © 2024 Kazilen Inc. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
