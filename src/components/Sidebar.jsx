import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  BedDouble, 
  FileText, 
  CreditCard, 
  Megaphone, 
  Settings, 
  LogOut,
  Sparkles,
  X
} from 'lucide-react';

export default function Sidebar({ 
  activeTab, 
  setActiveTab, 
  onLogout, 
  pendingComplaintsCount, 
  pendingFeesCount,
  hostelName,
  sidebarOpen,
  setSidebarOpen
}) {
  const menuItems = [
    { 
      id: 'dashboard', 
      label: 'Dashboard', 
      icon: LayoutDashboard 
    },
    { 
      id: 'students', 
      label: 'Students', 
      icon: Users 
    },
    { 
      id: 'rooms', 
      label: 'Rooms', 
      icon: BedDouble 
    },
    { 
      id: 'complaints', 
      label: 'Complaints', 
      icon: FileText,
      badge: pendingComplaintsCount > 0 ? pendingComplaintsCount : null,
      badgeColor: 'bg-red-500/10 text-red-500 border border-red-500/20'
    },
    { 
      id: 'fees', 
      label: 'Fee Tracker', 
      icon: CreditCard,
      badge: pendingFeesCount > 0 ? pendingFeesCount : null,
      badgeColor: 'bg-amber-500/10 text-amber-500 border border-amber-500/20'
    },
    { 
      id: 'notices', 
      label: 'Notices', 
      icon: Megaphone 
    },
    { 
      id: 'settings', 
      label: 'Settings', 
      icon: Settings 
    }
  ];

  return (
    <aside className={`w-64 flex-shrink-0 bg-white dark:bg-charcoal-900 border-r border-charcoal-200 dark:border-charcoal-800/80 flex flex-col justify-between h-screen fixed md:sticky top-0 left-0 z-50 transition-transform duration-300 md:translate-x-0 ${
      sidebarOpen ? 'translate-x-0' : '-translate-x-full'
    }`}>
      {/* Brand header */}
      <div>
        <div className="p-6 flex items-center justify-between border-b border-charcoal-100 dark:border-charcoal-800/50">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-600 to-emerald-400 flex items-center justify-center text-white font-bold shadow-md shadow-brand-500/25">
              H
            </div>
            <div>
              <span className="text-base font-bold tracking-tight text-charcoal-900 dark:text-white block font-heading">
                Hostel<span className="text-brand-500">Hive</span>
              </span>
              <span className="text-[10px] text-charcoal-400 font-medium tracking-wide uppercase">
                Management System
              </span>
            </div>
          </div>

          {/* Close button on mobile */}
          <button
            onClick={() => setSidebarOpen(false)}
            className="md:hidden p-1.5 rounded-lg border border-charcoal-200 dark:border-charcoal-800 text-charcoal-400 hover:text-charcoal-600 dark:hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation items */}
        <nav className="p-4 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setSidebarOpen(false); // Auto collapse on mobile selection
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer ${
                  isActive 
                    ? 'bg-brand-500/10 text-brand-600 dark:text-brand-400 border border-brand-500/20 shadow-[0_0_12px_rgba(16,185,129,0.05)]' 
                    : 'text-charcoal-500 hover:text-charcoal-800 dark:text-charcoal-400 dark:hover:text-white hover:bg-charcoal-50 dark:hover:bg-charcoal-800/50 border border-transparent'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 transition-transform ${isActive ? 'scale-110 text-brand-500' : 'group-hover:scale-105'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${item.badgeColor}`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer / Profile section */}
      <div className="p-4 border-t border-charcoal-100 dark:border-charcoal-800/50 space-y-4">
        {/* Active Hostel Widget */}
        <div className="p-3 bg-charcoal-50 dark:bg-charcoal-950 rounded-xl flex items-center gap-2.5 border border-charcoal-200/50 dark:border-charcoal-800/50">
          <Sparkles className="w-3.5 h-3.5 text-brand-500 flex-shrink-0" />
          <div className="min-w-0">
            <p className="text-[10px] text-charcoal-400 uppercase font-bold tracking-wider">Active Hostel</p>
            <p className="text-xs font-semibold text-charcoal-700 dark:text-charcoal-200 truncate">{hostelName || 'HostelHive'}</p>
          </div>
        </div>

        {/* User Card */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-brand-500/10 flex items-center justify-center text-brand-600 dark:text-brand-400 font-bold border border-brand-500/25">
              RK
            </div>
            <div className="min-w-0">
              <h5 className="text-xs font-semibold text-charcoal-800 dark:text-charcoal-200 truncate">Dr. Rajesh Kumar</h5>
              <p className="text-[10px] text-charcoal-400 truncate">Warden Admin</p>
            </div>
          </div>
          
          <button 
            onClick={onLogout}
            title="Sign Out"
            className="p-2 rounded-lg text-charcoal-400 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-500/5 dark:hover:bg-red-500/10 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
