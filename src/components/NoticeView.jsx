import React, { useState } from 'react';
import { 
  Megaphone, 
  Plus, 
  Trash2, 
  Pin, 
  Clock, 
  AlertTriangle, 
  CheckCircle,
  Bell,
  X
} from 'lucide-react';

export default function NoticeView({ 
  announcements, 
  onAddAnnouncement, 
  onDeleteAnnouncement 
}) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    category: 'General',
    important: false
  });

  const getCategoryColor = (cat) => {
    switch (cat) {
      case 'Maintenance': return 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/25';
      case 'Mess': return 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/25';
      case 'Event': return 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/25';
      default: return 'bg-brand-500/10 text-brand-600 dark:text-brand-400 border border-brand-500/25';
    }
  };

  const handlePostSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.content.trim()) return;

    const newNotice = {
      id: `ANN${String(announcements.length + 1).padStart(3, '0')}`,
      title: formData.title,
      content: formData.content,
      category: formData.category,
      important: formData.important,
      date: new Date().toISOString().split('T')[0]
    };

    onAddAnnouncement(newNotice);
    setShowAddModal(false);
    setFormData({
      title: '',
      content: '',
      category: 'General',
      important: false
    });
  };

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      {/* Header section */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
        <div>
          <h2 className="text-xl font-bold text-charcoal-900 dark:text-white font-heading">Bulletin Board</h2>
          <p className="text-xs text-charcoal-400">Broadcast important announcements, maintenance schedules, and mess menus to all residents</p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-1.5 px-4 py-2 bg-brand-500 hover:bg-brand-600 text-charcoal-950 text-xs font-semibold rounded-xl shadow-sm transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Post Announcement
        </button>
      </div>

      {/* Important / Pinned Notices Section */}
      {announcements.some(a => a.important) && (
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-charcoal-900 dark:text-white flex items-center gap-1.5 uppercase tracking-wide">
            <Pin className="w-3.5 h-3.5 text-brand-500 rotate-45" />
            Pinned & Critical Updates
          </h4>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {announcements.filter(a => a.important).map((notice) => (
              <div 
                key={notice.id} 
                className="relative bg-gradient-to-tr from-charcoal-900 via-charcoal-850 to-charcoal-950 dark:from-charcoal-900/40 dark:to-charcoal-950/20 p-5 rounded-2xl border border-charcoal-800 shadow-md flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-[9px] font-bold bg-red-500/10 text-red-400 border border-red-500/30 px-2 py-0.5 rounded-full">
                      IMPORTANT
                    </span>
                    <span className="text-[10px] text-charcoal-500 font-medium font-mono">{notice.date}</span>
                  </div>
                  
                  <h3 className="text-sm font-bold text-white font-heading">
                    {notice.title}
                  </h3>
                  <p className="text-xs text-charcoal-400 font-light leading-relaxed">
                    {notice.content}
                  </p>
                </div>

                <div className="flex justify-between items-center pt-2 border-t border-charcoal-800/80">
                  <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${getCategoryColor(notice.category)}`}>
                    {notice.category}
                  </span>
                  
                  <button
                    onClick={() => {
                      if (window.confirm('Delete this announcement?')) {
                        onDeleteAnnouncement(notice.id);
                      }
                    }}
                    className="p-1.5 rounded-lg hover:bg-red-550/10 text-charcoal-500 hover:text-red-400 transition-colors cursor-pointer"
                    title="Remove Bulletin"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Regular announcements feed */}
      <div className="space-y-4 pt-2">
        <h4 className="text-xs font-bold text-charcoal-900 dark:text-white uppercase tracking-wide">
          Recent Bulletins
        </h4>

        {announcements.filter(a => !a.important).length === 0 ? (
          <div className="glass-card rounded-2xl p-16 text-center space-y-3">
            <Megaphone className="w-12 h-12 text-charcoal-300 dark:text-charcoal-700 mx-auto" />
            <h3 className="text-base font-bold text-charcoal-800 dark:text-white font-heading">No Recent Notices</h3>
            <p className="text-xs text-charcoal-400 max-w-xs mx-auto">The notice board is currently clean. Use the post option above to broadcast message logs.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {announcements.filter(a => !a.important).map((notice) => (
              <div 
                key={notice.id} 
                className="glass-card rounded-2xl p-5 flex flex-col justify-between space-y-4 hover:border-brand-500/20 transition-all duration-300"
              >
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-[10px] text-charcoal-400">
                    <span className="font-mono">{notice.id}</span>
                    <span className="font-medium">{notice.date}</span>
                  </div>
                  
                  <h3 className="text-sm font-bold text-charcoal-900 dark:text-white line-clamp-1">
                    {notice.title}
                  </h3>
                  <p className="text-xs text-charcoal-500 dark:text-charcoal-400 line-clamp-4 leading-relaxed">
                    {notice.content}
                  </p>
                </div>

                <div className="flex justify-between items-center pt-3 border-t border-charcoal-100 dark:border-charcoal-800/80">
                  <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${getCategoryColor(notice.category)}`}>
                    {notice.category}
                  </span>
                  
                  <button
                    onClick={() => {
                      if (window.confirm('Delete this announcement?')) {
                        onDeleteAnnouncement(notice.id);
                      }
                    }}
                    className="p-1.5 rounded-lg hover:bg-red-500/5 hover:text-red-500 text-charcoal-400 dark:hover:bg-red-500/10 dark:hover:text-red-400 transition-colors cursor-pointer"
                    title="Remove Bulletin"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* POST ANNOUNCEMENT MODAL */}
      {showAddModal && (
        <div className="fixed inset-0 bg-charcoal-950/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-charcoal-900 border border-charcoal-200 dark:border-charcoal-850 rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-fade-in">
            <div className="px-6 py-4 border-b border-charcoal-100 dark:border-charcoal-800 flex justify-between items-center">
              <h3 className="text-sm font-bold text-charcoal-900 dark:text-white font-heading">Post New Bulletin Notice</h3>
              <button 
                onClick={() => setShowAddModal(false)}
                className="p-1 rounded-lg text-charcoal-400 hover:text-charcoal-700 dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <form onSubmit={handlePostSubmit} className="p-6 space-y-4">
              {/* Category */}
              <div>
                <label className="block text-[10px] font-bold text-charcoal-450 uppercase mb-1">Broadcasting Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                  className="w-full px-3.5 py-2.5 bg-charcoal-50 dark:bg-charcoal-950 border border-charcoal-200 dark:border-charcoal-850 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 text-charcoal-900 dark:text-white cursor-pointer"
                >
                  <option value="General">General Broadcast</option>
                  <option value="Maintenance">Maintenance Alert</option>
                  <option value="Mess">Mess Committee Update</option>
                  <option value="Event">Event / Extra Curricular</option>
                </select>
              </div>

              {/* Title */}
              <div>
                <label className="block text-[10px] font-bold text-charcoal-450 uppercase mb-1">Notice Heading Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Scheduled Power Outage"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  className="w-full px-3.5 py-2.5 bg-charcoal-50 dark:bg-charcoal-950 border border-charcoal-200 dark:border-charcoal-850 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 text-charcoal-900 dark:text-white"
                />
              </div>

              {/* Content */}
              <div>
                <label className="block text-[10px] font-bold text-charcoal-450 uppercase mb-1">Detailed Message Content</label>
                <textarea
                  required
                  rows="4"
                  placeholder="Write the full notice description here for residents..."
                  value={formData.content}
                  onChange={(e) => setFormData({...formData, content: e.target.value})}
                  className="w-full px-3.5 py-2.5 bg-charcoal-50 dark:bg-charcoal-950 border border-charcoal-200 dark:border-charcoal-850 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 text-charcoal-900 dark:text-white resize-none"
                />
              </div>

              {/* Important Checkbox */}
              <label className="flex items-center gap-2.5 cursor-pointer p-1">
                <input
                  type="checkbox"
                  checked={formData.important}
                  onChange={(e) => setFormData({...formData, important: e.target.checked})}
                  className="w-4.5 h-4.5 text-brand-500 border-charcoal-300 dark:border-charcoal-800 rounded focus:ring-brand-500/20 cursor-pointer"
                />
                <div className="text-xs">
                  <p className="font-semibold text-charcoal-850 dark:text-charcoal-200">Highlight & Pin this Notice</p>
                  <p className="text-[10px] text-charcoal-400">Forces announcement to show in critical headers block.</p>
                </div>
              </label>

              <div className="pt-4 border-t border-charcoal-150 dark:border-charcoal-800 flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-charcoal-500 hover:text-charcoal-800 dark:hover:text-white bg-charcoal-100 dark:bg-charcoal-800 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-brand-500 hover:bg-brand-600 text-charcoal-950 shadow-sm cursor-pointer"
                >
                  Publish Notice
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
