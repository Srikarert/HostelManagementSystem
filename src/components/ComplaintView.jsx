import React, { useState } from 'react';
import { 
  FileText, 
  AlertCircle, 
  CheckCircle, 
  Clock, 
  MessageSquare, 
  Filter, 
  ChevronRight, 
  Send,
  User,
  MapPin,
  Calendar,
  X
} from 'lucide-react';

export default function ComplaintView({ 
  complaints, 
  onUpdateComplaintStatus, 
  onAddComplaintReply 
}) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedPriority, setSelectedPriority] = useState('All');
  
  // Drawer/Modal State
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [replyText, setReplyText] = useState('');

  // Filtering Logic
  const filteredComplaints = complaints.filter(ticket => {
    const matchesCategory = selectedCategory === 'All' || ticket.category === selectedCategory;
    const matchesStatus = selectedStatus === 'All' || ticket.status === selectedStatus;
    const matchesPriority = selectedPriority === 'All' || ticket.priority === selectedPriority;
    return matchesCategory && matchesStatus && matchesPriority;
  });

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High': return 'bg-red-500/10 text-red-500 border border-red-500/25';
      case 'Medium': return 'bg-amber-500/10 text-amber-500 border border-amber-500/25';
      case 'Low': return 'bg-charcoal-200 text-charcoal-600 dark:bg-charcoal-800 dark:text-charcoal-400 border border-charcoal-700/10';
      default: return 'bg-charcoal-100 text-charcoal-500';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending': return 'bg-red-500/10 text-red-500';
      case 'In Progress': return 'bg-amber-500/10 text-amber-500';
      case 'Resolved': return 'bg-emerald-500/10 text-emerald-500';
      default: return 'bg-charcoal-100 text-charcoal-550';
    }
  };

  const handleOpenTicket = (ticket) => {
    setSelectedComplaint(ticket);
    setReplyText('');
  };

  const handleReplySubmit = (e) => {
    e.preventDefault();
    if (!replyText.trim() || !selectedComplaint) return;

    const newReply = {
      sender: "Admin",
      text: replyText,
      time: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };

    onAddComplaintReply(selectedComplaint.id, newReply);
    
    // Update local state copy of replies
    setSelectedComplaint(prev => ({
      ...prev,
      replies: [...prev.replies, newReply]
    }));

    setReplyText('');
  };

  const handleStatusChange = (status) => {
    if (!selectedComplaint) return;
    
    onUpdateComplaintStatus(selectedComplaint.id, status);
    
    // Update local state copy
    setSelectedComplaint(prev => ({
      ...prev,
      status: status
    }));
  };

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      {/* Header section */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
        <div>
          <h2 className="text-xl font-bold text-charcoal-900 dark:text-white font-heading">Support Desk</h2>
          <p className="text-xs text-charcoal-400">Track and respond to maintenance requests and complaints from residents</p>
        </div>
      </div>

      {/* Filter and Settings Panel */}
      <div className="glass-card rounded-2xl p-4 flex flex-wrap gap-4 items-center justify-between">
        <div className="flex flex-wrap items-center gap-3">
          {/* Category Filter */}
          <div className="flex items-center gap-1.5 bg-white dark:bg-charcoal-900 border border-charcoal-200 dark:border-charcoal-800 px-3 py-1.5 rounded-xl">
            <span className="text-[10px] font-bold text-charcoal-400 uppercase">Category</span>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="text-xs font-semibold bg-transparent text-charcoal-700 dark:text-charcoal-200 focus:outline-none cursor-pointer"
            >
              <option value="All">All Categories</option>
              <option value="Electrical">Electrical</option>
              <option value="Plumbing">Plumbing</option>
              <option value="WiFi/Network">WiFi/Network</option>
              <option value="Housekeeping">Housekeeping</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-1.5 bg-white dark:bg-charcoal-900 border border-charcoal-200 dark:border-charcoal-800 px-3 py-1.5 rounded-xl">
            <span className="text-[10px] font-bold text-charcoal-400 uppercase">Status</span>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="text-xs font-semibold bg-transparent text-charcoal-700 dark:text-charcoal-200 focus:outline-none cursor-pointer"
            >
              <option value="All">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
            </select>
          </div>

          {/* Priority Filter */}
          <div className="flex items-center gap-1.5 bg-white dark:bg-charcoal-900 border border-charcoal-200 dark:border-charcoal-800 px-3 py-1.5 rounded-xl">
            <span className="text-[10px] font-bold text-charcoal-400 uppercase">Priority</span>
            <select
              value={selectedPriority}
              onChange={(e) => setSelectedPriority(e.target.value)}
              className="text-xs font-semibold bg-transparent text-charcoal-700 dark:text-charcoal-200 focus:outline-none cursor-pointer"
            >
              <option value="All">All Priorities</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>
        </div>

        <span className="text-[11px] text-charcoal-400 font-semibold">
          Showing {filteredComplaints.length} Tickets
        </span>
      </div>

      {/* Grid of Complaints */}
      {filteredComplaints.length === 0 ? (
        <div className="glass-card rounded-2xl p-16 text-center space-y-3">
          <FileText className="w-12 h-12 text-charcoal-300 dark:text-charcoal-700 mx-auto" />
          <h3 className="text-base font-bold text-charcoal-800 dark:text-white font-heading">No Complaint Tickets Found</h3>
          <p className="text-xs text-charcoal-400 max-w-xs mx-auto">All clear! No issues match the selected parameters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredComplaints.map((ticket) => (
            <div 
              key={ticket.id} 
              onClick={() => handleOpenTicket(ticket)}
              className="glass-card rounded-2xl p-5 flex flex-col justify-between space-y-4 hover:border-brand-500/20 cursor-pointer transition-all duration-300 relative group"
            >
              {/* Header card details */}
              <div className="space-y-2">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] text-charcoal-400 font-semibold font-mono">{ticket.id}</span>
                  <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${getPriorityColor(ticket.priority)}`}>
                    {ticket.priority} Priority
                  </span>
                </div>

                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-charcoal-900 dark:text-white group-hover:text-brand-500 transition-colors line-clamp-1">
                    {ticket.title}
                  </h4>
                  <p className="text-xs text-charcoal-500 dark:text-charcoal-400 line-clamp-2 leading-relaxed">
                    {ticket.description}
                  </p>
                </div>
              </div>

              {/* Ticket details footer */}
              <div className="pt-3 border-t border-charcoal-100 dark:border-charcoal-800/80 flex items-center justify-between text-[11px]">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-charcoal-100 dark:bg-charcoal-800 flex items-center justify-center font-bold text-charcoal-600 dark:text-charcoal-350 text-[10px]">
                    {ticket.studentName.split(' ').map(n=>n[0]).join('')}
                  </div>
                  <div>
                    <p className="font-semibold text-charcoal-800 dark:text-charcoal-250 leading-tight">{ticket.studentName}</p>
                    <p className="text-[9px] text-charcoal-400">Room {ticket.studentRoom}</p>
                  </div>
                </div>

                <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${getStatusColor(ticket.status)}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${
                    ticket.status === 'Pending' 
                      ? 'bg-red-500' 
                      : ticket.status === 'In Progress'
                      ? 'bg-amber-500'
                      : 'bg-emerald-500'
                  }`}></span>
                  {ticket.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* DETAILED TICKET & CHAT DRAWER */}
      {selectedComplaint && (
        <div className="fixed inset-0 bg-charcoal-950/40 backdrop-blur-sm flex items-center justify-end z-50">
          <div className="bg-white dark:bg-charcoal-900 border-l border-charcoal-200 dark:border-charcoal-850 h-full w-full max-w-lg shadow-2xl flex flex-col justify-between overflow-hidden animate-fade-in">
            {/* Header */}
            <div className="px-6 py-4 border-b border-charcoal-100 dark:border-charcoal-800 flex justify-between items-center">
              <div>
                <span className="text-[10px] text-charcoal-400 font-bold font-mono">{selectedComplaint.id} • {selectedComplaint.category}</span>
                <h3 className="text-sm font-bold text-charcoal-900 dark:text-white font-heading line-clamp-1">{selectedComplaint.title}</h3>
              </div>
              <button 
                onClick={() => setSelectedComplaint(null)}
                className="p-1 rounded-lg text-charcoal-400 hover:text-charcoal-700 dark:hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Ticket body details & replies */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Detailed panel information */}
              <div className="p-4 bg-charcoal-50 dark:bg-charcoal-950 border border-charcoal-200/50 dark:border-charcoal-850 rounded-xl space-y-3">
                <p className="text-xs text-charcoal-800 dark:text-charcoal-200 leading-relaxed">
                  {selectedComplaint.description}
                </p>
                
                <div className="grid grid-cols-2 gap-3 pt-3 border-t border-charcoal-200 dark:border-charcoal-850 text-[11px] text-charcoal-500 dark:text-charcoal-400">
                  <div className="flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-charcoal-450" />
                    <span>Resident: <strong className="font-semibold text-charcoal-700 dark:text-charcoal-350">{selectedComplaint.studentName}</strong></span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-charcoal-450" />
                    <span>Room: <strong className="font-semibold text-charcoal-700 dark:text-charcoal-350">{selectedComplaint.studentRoom}</strong></span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-charcoal-450" />
                    <span>Logged on: <strong>{selectedComplaint.createdAt}</strong></span>
                  </div>
                </div>
              </div>

              {/* Status Manager */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-charcoal-900 dark:text-white">Admin Status Management</h4>
                <div className="flex gap-2">
                  {['Pending', 'In Progress', 'Resolved'].map((stat) => {
                    const isSelected = selectedComplaint.status === stat;
                    return (
                      <button
                        key={stat}
                        onClick={() => handleStatusChange(stat)}
                        className={`flex-1 py-1.5 text-xs font-semibold rounded-lg border transition-all cursor-pointer ${
                          isSelected 
                            ? 'bg-charcoal-900 dark:bg-brand-500 text-white dark:text-charcoal-950 border-transparent' 
                            : 'bg-white dark:bg-charcoal-900 text-charcoal-600 dark:text-charcoal-400 border-charcoal-200 dark:border-charcoal-800'
                        }`}
                      >
                        {stat}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Conversations timeline */}
              <div className="space-y-4">
                <h4 className="text-xs font-bold text-charcoal-900 dark:text-white">Replies & Activity Timeline</h4>
                
                <div className="space-y-3.5">
                  {/* Original Complaint Entry */}
                  <div className="flex gap-3 text-xs">
                    <div className="w-7 h-7 rounded-full bg-brand-500/10 flex items-center justify-center font-bold text-brand-500 text-[10px] flex-shrink-0">
                      {selectedComplaint.studentName.split(' ').map(n=>n[0]).join('')}
                    </div>
                    <div className="bg-charcoal-50 dark:bg-charcoal-900 p-3 rounded-xl flex-1 border border-charcoal-100 dark:border-charcoal-800/80">
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-bold text-charcoal-800 dark:text-charcoal-200">{selectedComplaint.studentName}</span>
                        <span className="text-[9px] text-charcoal-400 font-semibold">{selectedComplaint.createdAt}</span>
                      </div>
                      <p className="text-charcoal-700 dark:text-charcoal-300 leading-normal">
                        Opened this support ticket category: <span className="underline font-semibold">{selectedComplaint.category}</span>
                      </p>
                    </div>
                  </div>

                  {/* Replies Map */}
                  {selectedComplaint.replies.map((reply, index) => (
                    <div key={index} className="flex gap-3 text-xs">
                      <div className="w-7 h-7 rounded-full bg-charcoal-900 dark:bg-brand-500/10 border border-brand-500/20 flex items-center justify-center font-bold text-white dark:text-brand-400 text-[10px] flex-shrink-0">
                        A
                      </div>
                      <div className="bg-brand-500/5 dark:bg-charcoal-850 p-3 rounded-xl flex-1 border border-brand-500/10 dark:border-charcoal-800/80">
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-bold text-brand-650 dark:text-brand-400">{reply.sender}</span>
                          <span className="text-[9px] text-charcoal-400 font-semibold">{reply.time}</span>
                        </div>
                        <p className="text-charcoal-700 dark:text-charcoal-300 leading-normal">
                          {reply.text}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer reply entry form */}
            <form onSubmit={handleReplySubmit} className="p-4 border-t border-charcoal-150 dark:border-charcoal-800 bg-charcoal-50 dark:bg-charcoal-900/60">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Type admin response note..."
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  className="w-full pl-4 pr-12 py-3 bg-white dark:bg-charcoal-900 border border-charcoal-200 dark:border-charcoal-800 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 text-charcoal-900 dark:text-white"
                  required
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-lg bg-brand-500 hover:bg-brand-600 text-charcoal-950 transition-colors cursor-pointer"
                  title="Send Response"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
