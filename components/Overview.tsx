
import React, { useState, useMemo } from 'react';
import { OVERVIEW_STATS, MOCK_EMPLOYEES } from '../constants';
import { Employee } from '../types';

const Overview: React.FC = () => {
  const [sortKey, setSortKey] = useState<keyof Employee>('name');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterDept, setFilterDept] = useState('Dhammaan');

  const filteredEmployees = useMemo(() => {
    return MOCK_EMPLOYEES.filter(emp => {
      const matchesSearch = emp.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           emp.idNumber.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesDept = filterDept === 'Dhammaan' || emp.department === filterDept;
      return matchesSearch && matchesDept;
    }).sort((a, b) => {
      const valA = a[sortKey] || '';
      const valB = b[sortKey] || '';
      if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
      if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });
  }, [sortKey, sortOrder, searchQuery, filterDept]);

  const handleSort = (key: keyof Employee) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortOrder('asc');
    }
  };

  const departments = [
    'Dhammaan', 
    'Degmada Ibraahim-Koodbuur', 
    'Degmada Gacma-dheere', 
    'Degmada 26-June',
    'Degmada A-dhagax',
    'Degmada M-Haaruun',
    'Degmada M-Mooge',
    'Degmada G-Libaax',
    'Degmada 31-MAY',
    'Degmada M/Haybe'
  ];

  return (
    <div className="p-4 md:p-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header Section */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-12">
        <div>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tighter">
            Maamulka <span className="text-primary underline decoration-primary/20">Degmooyinka</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-3 text-lg font-medium flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">verified_user</span>
            Diiwaanka rasmiga ah: {MOCK_EMPLOYEES.length} shaqaale ah.
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <div className="relative flex-1 md:flex-none">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">search</span>
            <input 
              type="text" 
              placeholder="Raadi magaca..." 
              className="w-full md:w-64 pl-12 pr-6 py-3.5 bg-white dark:bg-slate-800 border-none rounded-2xl shadow-sm focus:ring-2 focus:ring-primary/20 font-bold"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button className="px-6 py-3.5 bg-primary text-white font-black rounded-2xl hover:bg-blue-600 transition-all flex items-center gap-2 shadow-xl shadow-primary/30 active:scale-95">
            <span className="material-symbols-outlined">download</span>
            Warbixin
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {OVERVIEW_STATS.map((stat, i) => (
          <div key={i} className="group relative bg-white dark:bg-slate-800 p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden">
            <div className="relative z-10">
              <div className={`size-14 rounded-2xl flex items-center justify-center mb-6 shadow-xl ${
                stat.color === 'blue' ? 'bg-blue-500 text-white' : stat.color === 'emerald' ? 'bg-emerald-500 text-white' : i%2===0 ? 'bg-purple-500 text-white' : 'bg-amber-500 text-white'
              }`}>
                <span className="material-symbols-outlined text-3xl">{stat.icon}</span>
              </div>
              <p className="text-slate-400 text-xs font-black uppercase tracking-[0.2em] mb-1">{stat.label}</p>
              <div className="flex items-end gap-3">
                <p className="text-4xl font-black text-slate-900 dark:text-white leading-none">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Table Section */}
      <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-[2.5rem] md:rounded-[3rem] border border-white dark:border-slate-700 shadow-2xl overflow-hidden">
        <div className="p-6 md:p-10 border-b border-slate-100 dark:border-slate-700 flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-black text-slate-900 dark:text-white">Diiwaanka</h3>
            <span className="px-4 py-1.5 bg-primary/10 text-primary text-xs font-black rounded-full uppercase tracking-widest">
              {filterDept}
            </span>
          </div>
          
          <div className="flex flex-wrap items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {departments.map((dept) => (
              <button
                key={dept}
                onClick={() => setFilterDept(dept)}
                className={`px-5 py-2.5 rounded-full text-[10px] font-black uppercase tracking-tighter whitespace-nowrap transition-all ${
                  filterDept === dept 
                    ? 'bg-primary text-white shadow-lg' 
                    : 'bg-slate-50 dark:bg-slate-900/50 text-slate-500 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {dept === 'Dhammaan' ? 'Dhammaan' : dept.split('Degmada ')[1]}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 dark:bg-slate-900/30">
                <th onClick={() => handleSort('name')} className="px-10 py-6 text-[11px] font-black text-slate-400 uppercase tracking-widest cursor-pointer hover:text-primary transition-colors">Magaca</th>
                <th className="px-10 py-6 text-[11px] font-black text-slate-400 uppercase tracking-widest">Degmada</th>
                <th className="px-10 py-6 text-[11px] font-black text-slate-400 uppercase tracking-widest">Xiriirka</th>
                <th className="px-10 py-6 text-[11px] font-black text-slate-400 uppercase tracking-widest text-right">Ficil</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {filteredEmployees.slice(0, 50).map((emp) => (
                <tr key={emp.id} className="group hover:bg-slate-50/80 dark:hover:bg-slate-700/50 transition-all">
                  <td className="px-10 py-6">
                    <div className="flex items-center gap-5">
                      <div className="size-14 rounded-[1.2rem] bg-slate-200 dark:bg-slate-700 bg-cover bg-center shadow-lg group-hover:scale-110 transition-transform" style={{ backgroundImage: `url('${emp.avatar}')` }}></div>
                      <div>
                        <p className="text-base font-black text-slate-900 dark:text-white group-hover:text-primary transition-colors">{emp.name}</p>
                        <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">{emp.idNumber}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-10 py-6">
                    <span className="text-sm font-black text-slate-700 dark:text-slate-300">{emp.department.split('Degmada ')[1]}</span>
                  </td>
                  <td className="px-10 py-6">
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400">{emp.role}</span>
                  </td>
                  <td className="px-10 py-6 text-right">
                    <button className="size-10 flex items-center justify-center bg-primary text-white shadow-lg rounded-xl hover:bg-blue-600 transition-all active:scale-90 ml-auto">
                      <span className="material-symbols-outlined text-[20px]">print</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Overview;
