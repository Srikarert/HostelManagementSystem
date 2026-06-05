import React, { useState } from 'react';
import { 
  Settings, 
  User, 
  Building, 
  Bell, 
  Moon, 
  Sun, 
  Lock,
  Save,
  CheckCircle,
  AlertTriangle
} from 'lucide-react';

export default function SettingsView({ 
  settings, 
  onUpdateSettings, 
  theme, 
  toggleTheme 
}) {
  const [formData, setFormData] = useState({ ...settings });
  const [profileForm, setProfileForm] = useState({
    name: 'Dr. Rajesh Kumar',
    email: 'warden@hostelhive.com',
    phone: '+91 99887 76655'
  });

  const [notificationForm, setNotificationForm] = useState({
    emailAlerts: true,
    smsAlerts: false,
    complaintEscalation: true,
    curfewReminders: true
  });

  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdateSettings(formData);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="p-6 space-y-6 max-w-4xl animate-fade-in">
      {/* Header section */}
      <div>
        <h2 className="text-xl font-bold text-charcoal-900 dark:text-white font-heading">Settings Console</h2>
        <p className="text-xs text-charcoal-400">Configure hostel operations, administrator profile and portal configurations</p>
      </div>

      {savedSuccess && (
        <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl text-emerald-600 dark:text-emerald-400 text-xs flex items-center gap-2">
          <CheckCircle className="w-4 h-4 flex-shrink-0" />
          <span>System configurations updated successfully! Changes saved in memory.</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Profile Details */}
        <div className="glass-card rounded-2xl p-5 space-y-4">
          <div className="flex items-center gap-2.5 pb-3 border-b border-charcoal-150 dark:border-charcoal-800">
            <User className="w-4 h-4 text-brand-500" />
            <h3 className="text-xs font-bold text-charcoal-900 dark:text-white uppercase tracking-wider">Warden Profile Details</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-[10px] font-bold text-charcoal-450 uppercase mb-1">Full Name</label>
              <input
                type="text"
                value={profileForm.name}
                onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-charcoal-50 dark:bg-charcoal-950 border border-charcoal-200 dark:border-charcoal-850 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 text-charcoal-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-charcoal-450 uppercase mb-1">Email Address</label>
              <input
                type="email"
                value={profileForm.email}
                onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-charcoal-50 dark:bg-charcoal-950 border border-charcoal-200 dark:border-charcoal-850 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 text-charcoal-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-charcoal-450 uppercase mb-1">Phone Number</label>
              <input
                type="text"
                value={profileForm.phone}
                onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-charcoal-50 dark:bg-charcoal-950 border border-charcoal-200 dark:border-charcoal-850 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 text-charcoal-900 dark:text-white"
              />
            </div>
          </div>
        </div>

        {/* Hostel settings */}
        <div className="glass-card rounded-2xl p-5 space-y-4">
          <div className="flex items-center gap-2.5 pb-3 border-b border-charcoal-150 dark:border-charcoal-800">
            <Building className="w-4 h-4 text-brand-500" />
            <h3 className="text-xs font-bold text-charcoal-900 dark:text-white uppercase tracking-wider">Hostel Operating Parameters</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-[10px] font-bold text-charcoal-450 uppercase mb-1">Hostel System Name</label>
              <input
                type="text"
                value={formData.hostelName}
                onChange={(e) => setFormData({ ...formData, hostelName: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-charcoal-50 dark:bg-charcoal-950 border border-charcoal-200 dark:border-charcoal-850 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 text-charcoal-900 dark:text-white"
                required
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-charcoal-450 uppercase mb-1">Curfew Alert Threshold</label>
              <input
                type="time"
                value={formData.curfewTime}
                onChange={(e) => setFormData({ ...formData, curfewTime: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-charcoal-50 dark:bg-charcoal-950 border border-charcoal-200 dark:border-charcoal-850 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 text-charcoal-900 dark:text-white cursor-pointer"
                required
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-charcoal-450 uppercase mb-1">Curfew Escapement</label>
              <div className="flex items-center mt-3.5 text-xs text-charcoal-500 dark:text-charcoal-400">
                <Lock className="w-3.5 h-3.5 text-charcoal-400 mr-1.5" />
                <span>Enforced System</span>
              </div>
            </div>
          </div>

          {/* Toggle Switches */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-3">
            {/* Allow Guest */}
            <label className="flex items-start gap-3.5 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.allowGuestRegistration}
                onChange={(e) => setFormData({ ...formData, allowGuestRegistration: e.target.checked })}
                className="w-4.5 h-4.5 text-brand-500 border-charcoal-350 dark:border-charcoal-800 rounded focus:ring-brand-500/20 cursor-pointer mt-0.5"
              />
              <div className="text-xs">
                <p className="font-semibold text-charcoal-850 dark:text-charcoal-200">Allow Resident Guest Registrations</p>
                <p className="text-[10px] text-charcoal-400">Provides visitors logs in the front desk client module.</p>
              </div>
            </label>

            {/* Maintenance mode */}
            <label className="flex items-start gap-3.5 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.maintenanceMode}
                onChange={(e) => setFormData({ ...formData, maintenanceMode: e.target.checked })}
                className="w-4.5 h-4.5 text-brand-500 border-charcoal-350 dark:border-charcoal-800 rounded focus:ring-brand-500/20 cursor-pointer mt-0.5"
              />
              <div className="text-xs">
                <p className="font-semibold text-charcoal-850 dark:text-charcoal-200">System Maintenance Freeze Mode</p>
                <p className="text-[10px] text-charcoal-400">Blocks rooms reservation alterations temporarily.</p>
              </div>
            </label>
          </div>
        </div>

        {/* Notifications & Themes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Notifications config */}
          <div className="glass-card rounded-2xl p-5 space-y-4">
            <div className="flex items-center gap-2.5 pb-2.5 border-b border-charcoal-150 dark:border-charcoal-800">
              <Bell className="w-4 h-4 text-brand-500" />
              <h3 className="text-xs font-bold text-charcoal-900 dark:text-white uppercase tracking-wider">Alert Preferences</h3>
            </div>

            <div className="space-y-3">
              <label className="flex items-center gap-2.5 cursor-pointer p-1">
                <input
                  type="checkbox"
                  checked={notificationForm.emailAlerts}
                  onChange={(e) => setNotificationForm({...notificationForm, emailAlerts: e.target.checked})}
                  className="w-4 h-4 text-brand-500 border-charcoal-300 dark:border-charcoal-800 rounded cursor-pointer"
                />
                <span className="text-xs font-medium text-charcoal-700 dark:text-charcoal-305">Warden email alerts summary</span>
              </label>

              <label className="flex items-center gap-2.5 cursor-pointer p-1">
                <input
                  type="checkbox"
                  checked={notificationForm.smsAlerts}
                  onChange={(e) => setNotificationForm({...notificationForm, smsAlerts: e.target.checked})}
                  className="w-4 h-4 text-brand-500 border-charcoal-300 dark:border-charcoal-800 rounded cursor-pointer"
                />
                <span className="text-xs font-medium text-charcoal-700 dark:text-charcoal-305">Emergency warden SMS logs</span>
              </label>

              <label className="flex items-center gap-2.5 cursor-pointer p-1">
                <input
                  type="checkbox"
                  checked={notificationForm.complaintEscalation}
                  onChange={(e) => setNotificationForm({...notificationForm, complaintEscalation: e.target.checked})}
                  className="w-4 h-4 text-brand-500 border-charcoal-300 dark:border-charcoal-800 rounded cursor-pointer"
                />
                <span className="text-xs font-medium text-charcoal-700 dark:text-charcoal-305">Auto escalates pending complaints</span>
              </label>
            </div>
          </div>

          {/* Theme switcher card */}
          <div className="glass-card rounded-2xl p-5 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center gap-2.5 pb-2.5 border-b border-charcoal-150 dark:border-charcoal-800">
                <Sun className="w-4 h-4 text-brand-500" />
                <h3 className="text-xs font-bold text-charcoal-900 dark:text-white uppercase tracking-wider">Interface theme</h3>
              </div>

              <p className="text-[11px] text-charcoal-400 leading-relaxed">
                Toggles the user interface colors between dark charcoal style and soft light mode styles.
              </p>
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              className="w-full flex items-center justify-between p-3.5 bg-charcoal-50 dark:bg-charcoal-950 hover:bg-charcoal-100 dark:hover:bg-charcoal-900 border border-charcoal-200 dark:border-charcoal-850 rounded-xl transition-all cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                {theme === 'dark' ? (
                  <>
                    <Moon className="w-4.5 h-4.5 text-brand-400" />
                    <span className="text-xs font-semibold text-charcoal-800 dark:text-white">Dark Charcoal Mode</span>
                  </>
                ) : (
                  <>
                    <Sun className="w-4.5 h-4.5 text-amber-500" />
                    <span className="text-xs font-semibold text-charcoal-800 dark:text-white">Soft Light Mode</span>
                  </>
                )}
              </div>
              <span className="text-[10px] text-brand-650 dark:text-brand-400 font-bold uppercase tracking-wider">Toggle</span>
            </button>
          </div>
        </div>

        {/* Action button */}
        <div className="flex justify-end pt-4">
          <button
            type="submit"
            className="flex items-center gap-2 px-5 py-3 bg-brand-500 hover:bg-brand-600 text-charcoal-950 font-bold text-xs rounded-xl shadow-md transition-all cursor-pointer"
          >
            <Save className="w-4 h-4" />
            Save Configurations
          </button>
        </div>
      </form>
    </div>
  );
}
