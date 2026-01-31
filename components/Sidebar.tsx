
import React from 'react';
import { AppView } from '../types';

interface SidebarProps {
  currentView: AppView;
  setView: (view: AppView) => void;
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView, isOpen, onClose }) => {
  const navItems = [
    { id: AppView.OVERVIEW, label: 'Guudmar', icon: 'grid_view' },
    { id: AppView.ANALYTICS, label: 'Falanqayn', icon: 'monitoring' },
    { id: AppView.EMPLOYEES, label: 'Shaqaalaha', icon: 'badge' },
    { id: AppView.ID_ENTRY, label: 'Diiwaangelin', icon: 'add_card' },
    { id: AppView.PRINTING, label: 'Daabacaad', icon: 'print' },
    { id: AppView.REPORTS, label: 'Warbixinnada', icon: 'description' },
  ];

  const handleNavClick = (view: AppView) => {
    setView(view);
    if (window.innerWidth < 1024) onClose();
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 lg:hidden animate-in fade-in duration-300"
          onClick={onClose}
        />
      )}

      <aside className={`fixed lg:static inset-y-0 left-0 w-72 bg-white dark:bg-background-dark border-r border-slate-200 dark:border-slate-800 flex flex-col z-50 transition-transform duration-300 transform ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="p-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="size-10 bg-gradient-to-br from-primary to-blue-700 rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/30">
              <span className="material-symbols-outlined font-bold">corporate_fare</span>
            </div>
            <div>
              <h1 className="text-slate-900 dark:text-white text-lg font-black tracking-tight leading-none">HR Office</h1>
              <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mt-1">Maamulka Shaqaalaha</p>
            </div>
          </div>
          <button onClick={onClose} className="lg:hidden text-slate-400">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-4 overflow-y-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 group ${
                currentView === item.id
                  ? 'bg-primary text-white shadow-lg shadow-primary/25 font-bold scale-[1.02]'
                  : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:translate-x-1'
              }`}
            >
              <span className={`material-symbols-outlined text-[22px] ${currentView === item.id ? 'fill-1' : 'group-hover:text-primary'}`}>
                {item.icon}
              </span>
              <span className="text-sm">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-6">
          <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-4 border border-slate-100 dark:border-slate-700">
            <div className="flex items-center gap-3 mb-3">
              <div className="size-8 rounded-full bg-emerald-500/10 flex items-center justify-center">
                <span className="material-symbols-outlined text-emerald-500 text-lg">verified</span>
              </div>
              <p className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider">Nidaamka waa OK</p>
            </div>
            <button className="w-full py-2.5 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg text-xs font-bold border border-slate-200 dark:border-slate-600 hover:shadow-md transition-all active:scale-95">
              HR Dashboard
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
