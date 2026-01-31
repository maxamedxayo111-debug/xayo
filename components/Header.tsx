
import React from 'react';

interface HeaderProps {
  onMenuClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
  return (
    <header className="h-20 bg-white/70 dark:bg-background-dark/70 backdrop-blur-2xl px-4 md:px-8 flex items-center justify-between z-30 sticky top-0 border-b border-slate-100 dark:border-slate-800">
      <div className="flex items-center gap-4 flex-1">
        <button 
          onClick={onMenuClick}
          className="lg:hidden size-11 flex items-center justify-center bg-slate-50 dark:bg-slate-800 rounded-xl text-slate-500"
        >
          <span className="material-symbols-outlined">menu</span>
        </button>
        
        <div className="relative w-full max-w-xl group hidden md:block">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-[22px] transition-colors group-focus-within:text-primary">search</span>
          <input
            className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl py-3 pl-12 pr-4 text-sm focus:ring-2 focus:ring-primary/20 dark:text-white placeholder:text-slate-400 transition-all font-medium"
            placeholder="Raadi magaca, ID-ga, waaxda..."
            type="text"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 md:gap-6">
        <div className="flex items-center gap-1 md:gap-2">
          <button className="size-10 md:size-11 flex items-center justify-center text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-2xl relative transition-all group">
            <span className="material-symbols-outlined text-[24px]">notifications</span>
            <span className="absolute top-3 right-3 size-2.5 bg-rose-500 border-2 border-white dark:border-background-dark rounded-full"></span>
          </button>
        </div>
        
        <div className="h-10 w-px bg-slate-100 dark:bg-slate-800 hidden sm:block"></div>
        
        <div className="flex items-center gap-3 cursor-pointer group bg-slate-50 dark:bg-slate-800/50 p-1 md:p-1.5 md:pr-4 rounded-2xl border border-slate-100 dark:border-slate-700 transition-all hover:shadow-md">
          <div
            className="size-10 rounded-xl bg-slate-200 dark:bg-slate-700 bg-cover bg-center ring-2 ring-white dark:ring-slate-800 shadow-sm shrink-0"
            style={{ backgroundImage: `url('https://api.dicebear.com/7.x/avataaars/svg?seed=Maxamed')` }}
          ></div>
          <div className="text-left hidden sm:block">
            <p className="text-sm font-black text-slate-900 dark:text-white leading-none">Maxamed Xayo</p>
            <p className="text-[10px] text-primary uppercase font-black tracking-widest mt-1">Maamule Sare</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
