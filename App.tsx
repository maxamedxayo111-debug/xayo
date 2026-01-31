
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Overview from './components/Overview';
import Analytics from './components/Analytics';
import IDEntry from './components/IDEntry';
import { AppView } from './types';

const App: React.FC = () => {
  const [currentView, setView] = useState<AppView>(AppView.OVERVIEW);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const renderView = () => {
    switch (currentView) {
      case AppView.OVERVIEW:
        return <Overview />;
      case AppView.ANALYTICS:
        return <Analytics />;
      case AppView.ID_ENTRY:
        return <IDEntry />;
      default:
        return (
          <div className="flex flex-col items-center justify-center h-full text-slate-500 p-8 text-center animate-in zoom-in duration-500">
            <div className="size-24 bg-slate-50 dark:bg-slate-800 rounded-3xl flex items-center justify-center mb-6">
               <span className="material-symbols-outlined text-6xl opacity-20">construction</span>
            </div>
            <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-2">Shaqada Way Socotaa</h3>
            <p className="max-w-xs">Qaybta <span className="font-black text-primary uppercase">{currentView}</span> weli gacanta ayaa lagu hayaa.</p>
            <button
              onClick={() => setView(AppView.OVERVIEW)}
              className="mt-8 px-8 py-3 bg-primary text-white rounded-2xl font-black shadow-xl shadow-primary/20 hover:scale-105 transition-all"
            >
              Ku Noqo Guudmarka
            </button>
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-background-light dark:bg-background-dark font-display selection:bg-primary/20 selection:text-primary-dark">
      <Sidebar 
        currentView={currentView} 
        setView={setView} 
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      
      <main className="flex-1 flex flex-col overflow-hidden relative">
        <Header onMenuClick={() => setIsSidebarOpen(true)} />
        <div className="flex-1 overflow-y-auto custom-scrollbar bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px]">
          <div className="max-w-[1600px] mx-auto">
            {renderView()}
          </div>
        </div>
      </main>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 20px;
        }
        .dark .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #1e293b;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #137fec;
        }

        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slide-in-from-bottom-4 { from { transform: translateY(1rem); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        @keyframes slide-in-from-bottom-6 { from { transform: translateY(2rem); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        @keyframes slide-in-from-right-4 { from { transform: translateX(1rem); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
        @keyframes zoom-in { from { transform: scale(0.9); opacity: 0; } to { transform: scale(1); opacity: 1; } }
        
        .animate-in {
          animation-duration: 500ms;
          animation-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
          animation-fill-mode: both;
        }
        .fade-in { animation-name: fade-in; }
        .slide-in-from-bottom-4 { animation-name: slide-in-from-bottom-4; }
        .slide-in-from-bottom-6 { animation-name: slide-in-from-bottom-6; }
        .slide-in-from-right-4 { animation-name: slide-in-from-right-4; }
        .zoom-in { animation-name: zoom-in; }
      `}</style>
    </div>
  );
};

export default App;
