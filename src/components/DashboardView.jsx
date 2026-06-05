import React from 'react';
import { 
  Users, 
  BedDouble, 
  DollarSign, 
  AlertCircle, 
  ArrowUpRight, 
  ArrowDownRight,
  TrendingUp, 
  Plus, 
  UserPlus, 
  Home, 
  Megaphone,
  Clock,
  ArrowRight
} from 'lucide-react';

export default function DashboardView({ 
  students, 
  rooms, 
  complaints, 
  payments, 
  announcements,
  setActiveTab 
}) {
  
  // Calculate statistics
  const totalStudents = students.length;
  const activeStudentsCount = students.filter(s => s.status === 'Active').length;
  
  const totalBedsCount = rooms.reduce((acc, r) => acc + r.capacity, 0);
  const occupiedBedsCount = rooms.reduce((acc, r) => acc + r.occupied, 0);
  const occupancyRate = totalBedsCount > 0 ? Math.round((occupiedBedsCount / totalBedsCount) * 100) : 0;
  
  const pendingComplaintsCount = complaints.filter(c => c.status === 'Pending').length;
  
  // Revenue calculations
  const totalRevenue = payments
    .filter(p => p.status === 'Paid')
    .reduce((acc, p) => acc + p.amount, 0);
    
  const pendingRevenue = payments
    .filter(p => p.status === 'Pending' || p.status === 'Overdue')
    .reduce((acc, p) => acc + p.amount, 0);

  // Recent activity simulator
  const recentActivities = [
    { id: 1, type: 'student', text: 'New student Aarav Sharma allocated to Room 101', time: '2 hours ago', icon: UserPlus, color: 'text-brand-500 bg-brand-500/10' },
    { id: 2, type: 'complaint', text: 'New complaint "WiFi intermittent connection" logged by Room 101', time: '4 hours ago', icon: AlertCircle, color: 'text-red-500 bg-red-500/10' },
    { id: 3, type: 'payment', text: 'Payment of $8,500 received from Riya Sen (Room 204)', time: '6 hours ago', icon: DollarSign, color: 'text-emerald-500 bg-emerald-500/10' },
    { id: 4, type: 'notice', text: 'Notice "Hostel Wi-Fi Upgrade Scheduled" published by Warden', time: '1 day ago', icon: Megaphone, color: 'text-blue-500 bg-blue-500/10' }
  ];

  // SVG Chart Helper Data
  const revenueHistory = [
    { month: 'Jan', amt: 48000 },
    { month: 'Feb', amt: 52000 },
    { month: 'Mar', amt: 61000 },
    { month: 'Apr', amt: 58000 },
    { month: 'May', amt: 67000 },
    { month: 'Jun', amt: 72000 }
  ];
  
  const maxRev = Math.max(...revenueHistory.map(d => d.amt));
  
  // Calculate SVG Points for Area Chart
  const chartWidth = 500;
  const chartHeight = 160;
  const padding = 20;
  
  const points = revenueHistory.map((d, index) => {
    const x = padding + (index * (chartWidth - padding * 2) / (revenueHistory.length - 1));
    const y = chartHeight - padding - (d.amt * (chartHeight - padding * 2) / maxRev);
    return `${x},${y}`;
  }).join(' ');

  const fillPoints = `${padding},${chartHeight - padding} ${points} ${chartWidth - padding},${chartHeight - padding}`;

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      {/* Welcome Widget */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-gradient-to-tr from-charcoal-900 via-charcoal-850 to-charcoal-950 dark:from-charcoal-900/50 dark:to-charcoal-950/30 p-6 rounded-2xl border border-charcoal-800 shadow-md">
        <div>
          <h2 className="text-xl font-bold text-white font-heading">Good afternoon, Dr. Rajesh Kumar</h2>
          <p className="text-charcoal-400 text-xs mt-1">Here is a summary of what's happening at HostelHive today.</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => setActiveTab('students')}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-brand-500 hover:bg-brand-600 text-charcoal-950 text-xs font-semibold rounded-lg shadow-sm transition-all cursor-pointer"
          >
            <UserPlus className="w-3.5 h-3.5" />
            Add Resident
          </button>
          <button 
            onClick={() => setActiveTab('rooms')}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-charcoal-800 hover:bg-charcoal-700 text-white text-xs font-semibold rounded-lg border border-charcoal-700 transition-all cursor-pointer"
          >
            <Home className="w-3.5 h-3.5" />
            Manage Rooms
          </button>
        </div>
      </div>

      {/* Analytics Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Metric 1 */}
        <div className="glass-card rounded-2xl p-5 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[11px] font-semibold text-charcoal-400 uppercase tracking-wider block">Total Residents</span>
            <h3 className="text-2xl font-bold text-charcoal-900 dark:text-white font-heading">{totalStudents}</h3>
            <span className="text-[10px] text-brand-600 dark:text-brand-400 font-semibold flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              {activeStudentsCount} Active Registers
            </span>
          </div>
          <div className="w-11 h-11 rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-400 flex items-center justify-center border border-brand-500/20">
            <Users className="w-5 h-5" />
          </div>
        </div>

        {/* Metric 2 */}
        <div className="glass-card rounded-2xl p-5 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[11px] font-semibold text-charcoal-400 uppercase tracking-wider block">Room Occupancy</span>
            <h3 className="text-2xl font-bold text-charcoal-900 dark:text-white font-heading">{occupancyRate}%</h3>
            <span className="text-[10px] text-charcoal-500 dark:text-charcoal-400 block font-medium">
              {occupiedBedsCount} / {totalBedsCount} Beds Occupied
            </span>
          </div>
          <div className="w-11 h-11 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center border border-blue-500/20">
            <BedDouble className="w-5 h-5" />
          </div>
        </div>

        {/* Metric 3 */}
        <div className="glass-card rounded-2xl p-5 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[11px] font-semibold text-charcoal-400 uppercase tracking-wider block">Revenue Collected</span>
            <h3 className="text-2xl font-bold text-charcoal-900 dark:text-white font-heading">${totalRevenue.toLocaleString()}</h3>
            <span className="text-[10px] text-amber-600 dark:text-amber-400 font-semibold">
              ${pendingRevenue.toLocaleString()} Pending Invoice dues
            </span>
          </div>
          <div className="w-11 h-11 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center border border-emerald-500/20">
            <DollarSign className="w-5 h-5" />
          </div>
        </div>

        {/* Metric 4 */}
        <div className="glass-card rounded-2xl p-5 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[11px] font-semibold text-charcoal-400 uppercase tracking-wider block">Open Complaints</span>
            <h3 className="text-2xl font-bold text-charcoal-900 dark:text-white font-heading">{pendingComplaintsCount}</h3>
            {pendingComplaintsCount > 0 ? (
              <span className="text-[10px] text-red-500 font-semibold flex items-center gap-0.5">
                <Clock className="w-3 h-3" /> Needs Immediate Action
              </span>
            ) : (
              <span className="text-[10px] text-brand-600 dark:text-brand-400 font-semibold">All tickets resolved</span>
            )}
          </div>
          <div className={`w-11 h-11 rounded-xl flex items-center justify-center border ${
            pendingComplaintsCount > 0 
              ? 'bg-red-500/10 text-red-500 border-red-500/20 animate-pulse' 
              : 'bg-charcoal-100 text-charcoal-500 dark:bg-charcoal-800 dark:text-charcoal-400 border-charcoal-200 dark:border-charcoal-700'
          }`}>
            <AlertCircle className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Visual Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue SVG Area Chart */}
        <div className="glass-card rounded-2xl p-5 lg:col-span-2 space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h4 className="text-sm font-bold text-charcoal-900 dark:text-white font-heading">Monthly Revenue Flow</h4>
              <p className="text-[10px] text-charcoal-400">Total collection trend for the last 6 months</p>
            </div>
            <div className="flex items-center gap-1 text-[11px] text-brand-500 font-semibold">
              <TrendingUp className="w-3.5 h-3.5" />
              +14% vs Q1
            </div>
          </div>

          {/* SVG Area Chart */}
          <div className="w-full">
            <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full h-auto overflow-visible">
              <defs>
                <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
                </linearGradient>
              </defs>
              
              {/* Grid Lines */}
              <line x1={padding} y1={padding} x2={chartWidth - padding} y2={padding} stroke="currentColor" className="text-charcoal-200/40 dark:text-charcoal-800/40" strokeDasharray="4 4" />
              <line x1={padding} y1={chartHeight / 2} x2={chartWidth - padding} y2={chartHeight / 2} stroke="currentColor" className="text-charcoal-200/40 dark:text-charcoal-800/40" strokeDasharray="4 4" />
              <line x1={padding} y1={chartHeight - padding} x2={chartWidth - padding} y2={chartHeight - padding} stroke="currentColor" className="text-charcoal-200/40 dark:text-charcoal-800/40" />

              {/* Area Path */}
              <polygon points={fillPoints} fill="url(#areaGradient)" />

              {/* Line Path */}
              <polyline
                fill="none"
                stroke="#10b981"
                strokeWidth="2.5"
                points={points}
              />

              {/* Data Points */}
              {revenueHistory.map((d, index) => {
                const x = padding + (index * (chartWidth - padding * 2) / (revenueHistory.length - 1));
                const y = chartHeight - padding - (d.amt * (chartHeight - padding * 2) / maxRev);
                return (
                  <g key={index} className="group/dot cursor-pointer">
                    <circle
                      cx={x}
                      cy={y}
                      r="4"
                      fill="#10b981"
                      stroke="white"
                      className="dark:stroke-charcoal-900"
                      strokeWidth="1.5"
                    />
                    <circle
                      cx={x}
                      cy={y}
                      r="8"
                      fill="#10b981"
                      className="opacity-0 group-hover/dot:opacity-20 transition-opacity"
                    />
                    {/* Tiny text tooltip */}
                    <text
                      x={x}
                      y={y - 8}
                      textAnchor="middle"
                      className="text-[9px] font-bold fill-charcoal-700 dark:fill-charcoal-300 opacity-0 group-hover/dot:opacity-100 transition-opacity pointer-events-none"
                    >
                      ${(d.amt / 1000).toFixed(0)}k
                    </text>
                  </g>
                );
              })}

              {/* X Axis Labels */}
              {revenueHistory.map((d, index) => {
                const x = padding + (index * (chartWidth - padding * 2) / (revenueHistory.length - 1));
                return (
                  <text
                    key={index}
                    x={x}
                    y={chartHeight - 4}
                    textAnchor="middle"
                    className="text-[10px] font-semibold fill-charcoal-400"
                  >
                    {d.month}
                  </text>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Room Block Occupancy Breakdown Bar Chart */}
        <div className="glass-card rounded-2xl p-5 space-y-4 flex flex-col justify-between">
          <div>
            <h4 className="text-sm font-bold text-charcoal-900 dark:text-white font-heading">Block Occupancy</h4>
            <p className="text-[10px] text-charcoal-400">Total beds versus occupied beds by gender blocks</p>
          </div>

          <div className="space-y-4">
            {/* Block A Progress */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs font-semibold">
                <span className="text-charcoal-700 dark:text-charcoal-350">Block A (Boys Block)</span>
                <span className="text-charcoal-900 dark:text-white">3 / 6 Beds (50%)</span>
              </div>
              <div className="w-full h-2 bg-charcoal-100 dark:bg-charcoal-800 rounded-full overflow-hidden">
                <div className="h-full bg-brand-500 rounded-full" style={{ width: '50%' }}></div>
              </div>
            </div>

            {/* Block B Progress */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs font-semibold">
                <span className="text-charcoal-700 dark:text-charcoal-350">Block B (Girls Block)</span>
                <span className="text-charcoal-900 dark:text-white">4 / 8 Beds (50%)</span>
              </div>
              <div className="w-full h-2 bg-charcoal-100 dark:bg-charcoal-800 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-400 rounded-full" style={{ width: '50%' }}></div>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-charcoal-100 dark:border-charcoal-800/80 flex items-center justify-between text-xs">
            <span className="text-charcoal-500">Overall Fill Rate</span>
            <span className="font-bold text-brand-600 dark:text-brand-400">{occupancyRate}% Occupied</span>
          </div>
        </div>
      </div>

      {/* Recent Activity & Short Notices panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity List */}
        <div className="glass-card rounded-2xl p-5 lg:col-span-2 space-y-4">
          <div className="flex justify-between items-center">
            <h4 className="text-sm font-bold text-charcoal-900 dark:text-white font-heading">Recent Activities</h4>
            <span className="text-[10px] text-charcoal-400 font-medium">Real-time log</span>
          </div>

          <div className="space-y-4">
            {recentActivities.map((act) => {
              const Icon = act.icon;
              return (
                <div key={act.id} className="flex gap-4 items-start text-sm">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${act.color}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-charcoal-850 dark:text-charcoal-200 leading-normal font-medium">
                      {act.text}
                    </p>
                    <span className="text-[10px] text-charcoal-400 block mt-0.5">
                      {act.time}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mini Notices Panel */}
        <div className="glass-card rounded-2xl p-5 space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <h4 className="text-sm font-bold text-charcoal-900 dark:text-white font-heading">Pinned Notices</h4>
              <span className="text-[10px] text-brand-600 dark:text-brand-400 font-semibold">Live Board</span>
            </div>
            
            <div className="space-y-3.5">
              {announcements.slice(0, 2).map((notice) => (
                <div key={notice.id} className="p-3 bg-charcoal-50 dark:bg-charcoal-900/60 border border-charcoal-200/50 dark:border-charcoal-800/40 rounded-xl space-y-1">
                  <div className="flex items-center justify-between">
                    <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${
                      notice.category === 'Maintenance' 
                        ? 'bg-amber-500/10 text-amber-500' 
                        : notice.category === 'Mess'
                        ? 'bg-blue-500/10 text-blue-500'
                        : 'bg-brand-500/10 text-brand-500'
                    }`}>
                      {notice.category}
                    </span>
                    <span className="text-[9px] text-charcoal-400 font-medium">{notice.date}</span>
                  </div>
                  <h5 className="text-xs font-semibold text-charcoal-900 dark:text-white truncate">
                    {notice.title}
                  </h5>
                  <p className="text-[10px] text-charcoal-500 dark:text-charcoal-400 line-clamp-2 leading-relaxed">
                    {notice.content}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <button 
            onClick={() => setActiveTab('notices')}
            className="w-full text-center text-xs font-semibold text-brand-600 dark:text-brand-400 flex items-center justify-center gap-1 hover:underline mt-4 cursor-pointer"
          >
            Go to Bulletin Board
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
