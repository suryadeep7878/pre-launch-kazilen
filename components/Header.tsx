import React from 'react';

export const Header: React.FC = () => {

  return (
    <nav className="sticky top-0 z-50 bg-kazilen-blue px-6 py-4 dark:bg-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <img src="/logo.png" alt="Kazilen" className="h-8" />
        </div>


      </div>
    </nav>
  );
};

