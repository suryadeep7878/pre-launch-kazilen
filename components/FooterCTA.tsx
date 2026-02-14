
import React from 'react';

export const FooterCTA: React.FC = () => {
  return (
    <section className="py-32 px-6 bg-kazilen-blue dark:bg-slate-950 relative overflow-hidden text-center transition-colors duration-300">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,rgba(255,159,41,0.1)_0%,transparent_70%)]"></div>

      <div className="max-w-4xl mx-auto relative z-10 space-y-12">
        <h2 className="text-4xl md:text-6xl font-black text-white leading-tight">
          Ready to transform how you <br />
          manage home services?
        </h2>

        <p className="text-white/60 text-xl max-w-2xl mx-auto">
          Join the 1,284+ people who trust Kazilen for their home maintenance and repair needs.
        </p>

        <div className="space-y-6">
          <button className="px-16 py-6 bg-kazilen-accent hover:bg-white text-kazilen-blue font-black text-2xl rounded-2xl transition-all shadow-[0_0_50px_rgba(255,159,41,0.3)] hover:shadow-white/20 active:scale-95 flex items-center gap-3 mx-auto group">
            Start Now
            <span className="material-symbols-outlined font-black transition-transform group-hover:translate-x-2">arrow_forward</span>
          </button>


        </div>
      </div>

      {/* More floating blurs */}
      <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl"></div>
      <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl"></div>
    </section>
  );
};
