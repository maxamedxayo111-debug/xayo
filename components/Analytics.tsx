
import React from 'react';
import { ANALYTICS_ACTIVITIES, MOCK_EMPLOYEES } from '../constants';

const Analytics: React.FC = () => {
  return (
    <div className="p-8 max-w-[1440px] mx-auto w-full grid grid-cols-12 gap-8 animate-in fade-in zoom-in-95 duration-500">
      {/* Left & Center Column */}
      <div className="col-span-12 lg:col-span-8 flex flex-col gap-8">
        {/* PageHeading */}
        <div className="flex flex-col gap-2">
          <h1 className="text-slate-900 dark:text-white text-4xl font-black tracking-tight">ID Tracking Dashboard</h1>
          <p className="text-slate-500 dark:text-slate-400 text-lg">Live monitoring of production pipelines and issuance metrics.</p>
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="glass-card p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Total Employees</p>
            <div className="flex items-end gap-2">
              <span className="text-3xl font-black text-slate-900 dark:text-white">2,500</span>
              <span className="text-accent-teal text-sm font-bold flex items-center mb-1">
                <span className="material-symbols-outlined text-sm">trending_up</span> 12%
              </span>
            </div>
          </div>
          <div className="glass-card p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Cards Issued</p>
            <div className="flex items-end gap-2">
              <span className="text-3xl font-black text-slate-900 dark:text-white">1,850</span>
              <span className="text-primary text-sm font-bold mb-1">74% Total</span>
            </div>
          </div>
          <div className="glass-card p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Pending Design</p>
            <div className="flex items-end gap-2">
              <span className="text-3xl font-black text-slate-900 dark:text-white">142</span>
              <span className="text-accent-purple text-sm font-bold flex items-center mb-1">
                <span className="material-symbols-outlined text-sm">pending_actions</span> Urgent
              </span>
            </div>
          </div>
        </div>

        {/* Issuance Progress Chart Section */}
        <div className="glass-card p-10 rounded-2xl shadow-xl flex flex-col items-center justify-center relative overflow-hidden group">
          <div className="absolute -top-24 -left-24 size-64 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-all duration-700"></div>
          <div className="absolute -bottom-24 -right-24 size-64 bg-accent-purple/10 rounded-full blur-3xl group-hover:bg-accent-purple/20 transition-all duration-700"></div>
          <h3 className="text-slate-900 dark:text-white text-2xl font-bold mb-8 relative z-10">Production Lifecycle Progress</h3>
          <div className="relative size-64 flex items-center justify-center z-10 transition-transform group-hover:scale-105 duration-500">
            <svg className="size-full" viewBox="0 0 100 100">
              <circle className="text-slate-200 dark:text-slate-800" cx="50" cy="50" fill="transparent" r="42" stroke="currentColor" strokeWidth="8"></circle>
              <defs>
                <linearGradient id="gradient" x1="0%" x2="100%" y1="0%" y2="0%">
                  <stop offset="0%" stopColor="#137fec" />
                  <stop offset="100%" stopColor="#2dd4bf" />
                </linearGradient>
              </defs>
              <circle
                className="progress-ring-circle transition-all duration-1000 ease-out"
                cx="50" cy="50" fill="transparent" r="42" stroke="url(#gradient)"
                strokeDasharray="263.89"
                strokeDashoffset="68"
                strokeLinecap="round"
                strokeWidth="8"
                style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%' }}
              ></circle>
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="text-5xl font-black tracking-tighter text-slate-900 dark:text-white">74%</span>
              <span className="text-sm font-medium text-slate-500 uppercase tracking-widest">Completed</span>
            </div>
          </div>
          <div className="w-full max-w-md mt-10 space-y-4 relative z-10">
            <div className="flex justify-between items-end">
              <div>
                <p className="text-slate-900 dark:text-white font-bold text-lg leading-tight">Current Batch: North Campus</p>
                <p className="text-sm text-slate-500">1,850 of 2,500 cards successfully printed</p>
              </div>
              <span className="text-primary font-bold text-lg">74%</span>
            </div>
            <div className="h-3 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-primary to-accent-teal rounded-full transition-all duration-1000 ease-out" style={{ width: '74%' }}></div>
            </div>
          </div>
        </div>

        {/* Recently Added Employees Grid */}
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between px-2">
            <h3 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">Recently Added Personnel</h3>
            <button className="text-primary font-bold text-sm hover:underline transition-all">View All Registry</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {MOCK_EMPLOYEES.slice(0, 2).map((emp, i) => (
              <div key={emp.id} className="glass-card p-4 rounded-xl shadow-sm flex gap-4 items-center group cursor-pointer transition-all hover:translate-y-[-4px] hover:shadow-lg">
                <div className="size-24 rounded-lg bg-center bg-cover border-2 border-white dark:border-slate-700 shadow-sm shrink-0 transition-transform group-hover:scale-95" style={{ backgroundImage: `url('${emp.avatar}')` }}></div>
                <div className="flex flex-col flex-1 overflow-hidden">
                  <div className="flex justify-between items-start">
                    <span className={`text-[10px] font-black px-2 py-0.5 rounded uppercase mb-1 ${
                      i === 0 ? 'bg-accent-teal/10 text-accent-teal' : 'bg-primary/10 text-primary'
                    }`}>
                      {i === 0 ? 'Active' : 'Printing'}
                    </span>
                    <span className="material-symbols-outlined text-slate-300 dark:text-slate-600 group-hover:text-primary transition-colors">qr_code_2</span>
                  </div>
                  <p className="text-slate-900 dark:text-white font-bold text-lg truncate">{emp.name}</p>
                  <p className="text-xs text-slate-500 font-medium mb-3">{emp.role}</p>
                  <div className="h-10 w-full bg-slate-50 dark:bg-slate-800 rounded border border-slate-200 dark:border-slate-700 p-1.5 flex items-center gap-2">
                    <div className="size-6 bg-primary/20 rounded-full flex items-center justify-center">
                      <span className="material-symbols-outlined text-xs text-primary">verified</span>
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="h-1 w-12 bg-slate-300 dark:bg-slate-600 rounded"></div>
                      <div className="h-1 w-8 bg-slate-200 dark:bg-slate-700 rounded"></div>
                    </div>
                    <div className="size-5 bg-white/50 dark:bg-white/10 rounded flex items-center justify-center">
                      <span className="material-symbols-outlined text-[10px] text-slate-400">shield</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Sidebar / Action Panel */}
      <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
        <div className="glass-card p-6 rounded-2xl border-2 border-primary/10 shadow-lg animate-in slide-in-from-right-4 duration-700">
          <div className="flex items-center gap-2 mb-4">
            <span className="material-symbols-outlined text-primary">bolt</span>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Quick Actions</h3>
          </div>
          <p className="text-slate-500 text-sm mb-6">Manage design workflows, print queues, and system overrides.</p>
          <div className="flex flex-col gap-3">
            <button className="flex items-center justify-between w-full h-14 px-4 bg-primary text-white rounded-xl font-bold transition-all hover:bg-blue-600 hover:shadow-lg active:scale-[0.98] group">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined group-hover:rotate-12 transition-transform">add_card</span>
                <span>New Card Design</span>
              </div>
              <span className="material-symbols-outlined text-lg">chevron_right</span>
            </button>
            <button className="flex items-center justify-between w-full h-14 px-4 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white rounded-xl font-bold transition-all hover:bg-slate-200 dark:hover:bg-slate-700 active:scale-[0.98] group">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">print</span>
                <span>Batch Print Queue</span>
              </div>
              <span className="bg-primary/20 text-primary text-xs px-2 py-0.5 rounded-full">24</span>
            </button>
            <button className="flex items-center justify-between w-full h-14 px-4 border-2 border-dashed border-slate-300 dark:border-slate-700 text-slate-500 rounded-xl font-bold transition-all hover:border-primary hover:text-primary active:scale-[0.98] group">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined group-hover:-translate-y-1 transition-transform">upload_file</span>
                <span>Import CSV Data</span>
              </div>
              <span className="material-symbols-outlined text-lg">publish</span>
            </button>
          </div>
        </div>

        <div className="glass-card p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 flex-1 min-h-[400px]">
          <h3 className="text-lg font-bold mb-6 flex items-center justify-between text-slate-900 dark:text-white">
            <span>Production Feed</span>
            <span className="relative flex size-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-teal opacity-75"></span>
              <span className="relative inline-flex rounded-full size-2 bg-accent-teal"></span>
            </span>
          </h3>
          <div className="space-y-6">
            {ANALYTICS_ACTIVITIES.map((act, i) => (
              <div key={i} className="flex gap-4 items-start relative pb-6 border-l-2 border-slate-100 dark:border-slate-800 ml-2 pl-6 last:pb-0 last:border-0">
                <div className={`absolute -left-[9px] top-0 size-4 rounded-full ring-4 ring-white dark:ring-background-dark ${
                  act.type === 'success' ? 'bg-accent-teal' : act.type === 'warning' ? 'bg-amber-500' : 'bg-primary'
                }`}></div>
                <div className="flex flex-col gap-1">
                  <p className="text-xs text-slate-500 font-bold">{act.time}</p>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed" dangerouslySetInnerHTML={{ __html: act.message.replace(/"([^"]+)"/g, '<span class="font-bold">$1</span>').replace(/#(\d+-\w+)/g, '<span class="font-bold">$0</span>') }}></p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-8 py-3 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all active:scale-95">
            Download Activity Report
          </button>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
