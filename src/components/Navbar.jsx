import React, { useState, useRef, useEffect } from 'react';
import { 
  Bell, 
  Sun, 
  Moon, 
  Calendar, 
  Check, 
  AlertTriangle, 
  MessageSquare, 
  CreditCard,
  Menu
} from 'lucide-react';

export default function Navbar({ 
  activeTab, 
  theme, 
  toggleTheme, 
  notifications = [],
  onMenuClick 
}) {
  const [showNotifications, setShowNotifications] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const getPageTitle = () => {
    switch (activeTab) {
      case 'dashboard': return 'Dashboard Overview';
      case 'students': return 'Student Register';
      case 'rooms': return 'Room Allocations';
      case 'complaints': return 'Complaint Desk';
      case 'fees': return 'Fee & Revenue Ledger';
      case 'notices': return 'Announcements Board';
      case 'settings': return 'System Settings';
      default: return 'HostelHive';
    }
  };

  const getTodayDate = () => {
    const options = { weekday: 'long', year: 'numeric', month: 'short', day: 'numeric' };
    return new Date().toLocaleDateString('en-US', options);
  };

  return (
    <header className="h-16 px-6 bg-white dark:bg-charcoal-900 border-b border-charcoal-200 dark:border-charcoal-800/80 flex items-center justify-between sticky top-0 z-30">
      {/* Title & Mobile Hamburger Menu */}
      <div className="flex items-center gap-2">
        <button
          onClick={onMenuClick}
          className="md:hidden p-2 rounded-xl border border-charcoal-200 dark:border-charcoal-800 text-charcoal-500 dark:text-charcoal-400 hover:text-charcoal-800 dark:hover:text-white hover:bg-charcoal-50 dark:hover:bg-charcoal-850 transition-colors cursor-pointer mr-1"
          title="Open Menu"
        >
          <Menu className="w-4 h-4" />
        </button>
        
        <div>
          <h1 className="text-base sm:text-xl font-bold tracking-tight text-charcoal-900 dark:text-white">
            {getPageTitle()}
          </h1>
          <p className="text-[10px] text-charcoal-400 font-medium hidden sm:flex items-center gap-1.5 mt-0.5">
            <Calendar className="w-3.5 h-3.5" />
            {getTodayDate()}
          </p>
        </div>
      </div>

      {/* Control bar */}
      <div className="flex items-center gap-3.5 relative">
        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-xl border border-charcoal-200 dark:border-charcoal-800 text-charcoal-500 dark:text-charcoal-400 hover:text-charcoal-800 dark:hover:text-white hover:bg-charcoal-50 dark:hover:bg-charcoal-850 transition-colors cursor-pointer"
          title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        {/* Notifications */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-xl border border-charcoal-200 dark:border-charcoal-800 text-charcoal-500 dark:text-charcoal-400 hover:text-charcoal-800 dark:hover:text-white hover:bg-charcoal-50 dark:hover:bg-charcoal-850 transition-colors relative cursor-pointer"
          >
            <Bell className="w-4 h-4" />
            {notifications.length > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 ring-2 ring-white dark:ring-charcoal-900"></span>
            )}
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 mt-2.5 w-72 sm:w-80 bg-white dark:bg-charcoal-900 border border-charcoal-200 dark:border-charcoal-800/80 rounded-2xl shadow-xl z-50 overflow-hidden animate-fade-in">
              <div className="p-4 border-b border-charcoal-100 dark:border-charcoal-800 flex items-center justify-between">
                <h4 className="text-sm font-semibold text-charcoal-800 dark:text-white">Notifications</h4>
                <span className="text-[10px] bg-brand-50 text-brand-600 dark:bg-brand-950/50 dark:text-brand-400 px-2 py-0.5 rounded-full font-bold">
                  {notifications.length} Unread
                </span>
              </div>
              
              <div className="max-h-72 overflow-y-auto">
                {notifications.length === 0 ? (
                  <div className="p-6 text-center text-charcoal-400 dark:text-charcoal-500 text-xs">
                    No new alerts or reminders.
                  </div>
                ) : (
                  <div className="divide-y divide-charcoal-100 dark:divide-charcoal-800">
                    {notifications.map((notif) => (
                      <div key={notif.id} className="p-3.5 hover:bg-charcoal-50 dark:hover:bg-charcoal-850 transition-colors flex gap-3">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                          notif.type === 'complaint' 
                            ? 'bg-red-500/10 text-red-500' 
                            : notif.type === 'payment'
                            ? 'bg-amber-500/10 text-amber-500'
                            : 'bg-brand-500/10 text-brand-500'
                        }`}>
                          {notif.type === 'complaint' && <MessageSquare className="w-4 h-4" />}
                          {notif.type === 'payment' && <CreditCard className="w-4 h-4" />}
                          {notif.type === 'system' && <AlertTriangle className="w-4 h-4" />}
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-medium text-charcoal-800 dark:text-charcoal-200 leading-snug">
                            {notif.text}
                          </p>
                          <span className="text-[9px] text-charcoal-400 mt-1 block font-medium">
                            {notif.time}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {notifications.length > 0 && (
                <div className="p-2.5 bg-charcoal-50 dark:bg-charcoal-900 border-t border-charcoal-100 dark:border-charcoal-800 text-center">
                  <button 
                    onClick={() => {
                      alert('Cleared all notifications.');
                      setShowNotifications(false);
                    }}
                    className="text-xs font-semibold text-charcoal-500 hover:text-charcoal-800 dark:hover:text-white cursor-pointer"
                  >
                    Clear All Alerts
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
