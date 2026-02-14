
import React from 'react';

export const Hero: React.FC = () => {
  const [count, setCount] = React.useState(1284);

  // Fetch initial count
  React.useEffect(() => {
    fetch('https://api.counterapi.dev/v1/kazilen-app/interest')
      .then(res => res.json())
      .then(data => {
        if (data.count) setCount(data.count);
      })
      .catch(err => console.error('Failed to fetch count:', err));
  }, []);

  const handleIncrement = () => {
    // Optimistic update
    setCount(prev => prev + 1);

    fetch('https://api.counterapi.dev/v1/kazilen-app/interest/up')
      .then(res => res.json())
      .then(data => {
        if (data.count) setCount(data.count);
      })
      .catch(err => console.error('Failed to increment count:', err));
  };

  return (
    <section className="bg-kazilen-blue dark:bg-slate-950 pt-16 pb-24 px-6 relative overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-10 z-10">
          <button
            onClick={handleIncrement}
            className="inline-flex items-center justify-center gap-3 bg-white/10 border border-white/20 px-8 py-4 rounded-full hover:bg-white/20 transition-all cursor-pointer active:scale-95 w-full sm:w-auto"
          >
            <span className="text-2xl">🔥</span>
            <span className="text-xl font-bold text-white">
              {count.toLocaleString()} people are interested in Kazilen
            </span>
          </button>

          <h1 className="text-5xl lg:text-7xl font-black text-white leading-tight">
            Kazilen – Your Trusted <br />
            <span className="text-kazilen-accent">Local Service Partner</span>
          </h1>

          <p className="text-xl text-white/70 max-w-xl leading-relaxed">
            Connecting you with verified local plumbers, electricians, and cleaners instantly. Quality help is just a click away.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-10 py-5 bg-kazilen-accent hover:bg-white text-kazilen-blue font-bold text-lg rounded-xl transition-all shadow-xl shadow-kazilen-accent/10 active:scale-95">
              Start Now
            </button>
            <button className="px-10 py-5 bg-white/5 hover:bg-white/10 border border-white/20 text-white font-bold text-lg rounded-xl transition-all">
              How it works
            </button>
          </div>
        </div>

        <div className="relative">
          <div className="relative rounded-[2.5rem] overflow-hidden border-[12px] border-white/10 shadow-2xl bg-white/5 aspect-[4/3]">
            <img
              src="https://picsum.photos/seed/worker/800/600"
              alt="Professional worker"
              className="w-full h-full object-cover grayscale-[0.2]"
            />
            <div className="absolute bottom-8 left-8 right-8 p-6 bg-white rounded-2xl shadow-2xl flex items-center gap-4 animate-bounce-subtle">
              <div className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-white text-2xl">verified</span>
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-lg">Verified Expert</h4>
                <p className="text-slate-500 text-sm">Background checked & vetted</p>
              </div>
            </div>
          </div>

          {/* Decorative blur elements */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-kazilen-accent/20 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl"></div>
        </div>
      </div>
    </section>
  );
};
