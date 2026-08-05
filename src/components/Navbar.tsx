import React from 'react';
import { useHospital } from '../context/HospitalContext';
import { 
  Building2, 
  Search, 
  UserPlus, 
  PlusCircle, 
  Bell, 
  Calendar, 
  Users, 
  Stethoscope, 
  Inbox, 
  Receipt, 
  History,
  Trash2,
  Database
} from 'lucide-react';

interface NavbarProps {
  onOpenAddDoctor: () => void;
  onOpenAddPatient: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenAddDoctor, onOpenAddPatient }) => {
  const { 
    activeTab, 
    setActiveTab, 
    searchQuery, 
    setSearchQuery, 
    messages, 
    doctors, 
    patients,
    clearAllData,
    loadDemoData
  } = useHospital();

  const unreadMessagesCount = messages.filter(m => !m.read).length;

  const navItems = [
    { id: 'booking', label: 'Patient Booking', icon: Calendar },
    { id: 'doctors', label: `Doctors (${doctors.length})`, icon: Stethoscope },
    { id: 'admin', label: 'Admin Dashboard', icon: Building2 },
    { id: 'inbox', label: 'Doctor Inbox', icon: Inbox, badge: unreadMessagesCount },
    { id: 'billing', label: '24-Hr Billing', icon: Receipt },
    { id: 'logs', label: 'Audit Logs', icon: History },
  ];

  return (
    <header className="bg-slate-900 text-white shadow-lg sticky top-0 z-40 border-b border-slate-800">
      {/* Top Main Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('booking')}>
            <div className="w-10 h-10 rounded-xl bg-teal-500 flex items-center justify-center text-slate-950 font-bold shadow-md shadow-teal-500/20">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
                MediCare Hospital
                <span className="bg-teal-500/20 text-teal-300 text-xs px-2 py-0.5 rounded-full font-medium border border-teal-500/30">
                  Live System
                </span>
              </h1>
              <p className="text-xs text-slate-400">Super Speciality Healthcare Management</p>
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-md hidden md:block">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search doctors by name/dept, or patients by disease..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-800/80 text-slate-100 placeholder-slate-400 text-sm pl-9 pr-4 py-2 rounded-lg border border-slate-700 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Header Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={onOpenAddDoctor}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-500 text-white text-xs sm:text-sm font-medium transition shadow-sm"
            >
              <Stethoscope className="w-4 h-4" />
              <span className="hidden sm:inline">+ Add Doctor</span>
              <span className="sm:hidden">+ Doctor</span>
            </button>

            <button
              onClick={onOpenAddPatient}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-medium transition shadow-sm"
            >
              <UserPlus className="w-4 h-4" />
              <span className="hidden sm:inline">+ Add Patient</span>
              <span className="sm:hidden">+ Patient</span>
            </button>

            {/* Load Demo Data or Clear Reset option */}
            {doctors.length === 0 ? (
              <button
                onClick={loadDemoData}
                title="Load sample doctors to quickly test appointment matching"
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 text-xs border border-amber-500/30 transition"
              >
                <Database className="w-3.5 h-3.5" />
                <span className="hidden lg:inline">Sample Data</span>
              </button>
            ) : (
              <button
                onClick={() => {
                  if (confirm('Reset all hospital data to empty clean state?')) {
                    clearAllData();
                  }
                }}
                title="Clear all data (Reset to clean slate)"
                className="p-2 rounded-lg bg-slate-800 hover:bg-rose-900/40 text-slate-400 hover:text-rose-300 transition"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>

        </div>

        {/* Mobile Search Bar */}
        <div className="pb-3 md:hidden">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search doctor name, department, disease..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-800 text-slate-100 placeholder-slate-400 text-xs pl-9 pr-4 py-2 rounded-lg border border-slate-700 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Nav Tabs */}
      <div className="bg-slate-950/80 border-t border-slate-800/80 overflow-x-auto scrollbar-none">
        <div className="max-w-7xl mx-auto px-4 flex gap-1 sm:gap-2 py-2 text-xs sm:text-sm font-medium">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg whitespace-nowrap transition ${
                  isActive
                    ? 'bg-teal-500/20 text-teal-300 border border-teal-500/40 font-semibold shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-teal-400' : 'text-slate-400'}`} />
                <span>{item.label}</span>
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="ml-1 bg-rose-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full animate-pulse">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
