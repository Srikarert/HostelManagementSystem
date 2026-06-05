import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Plus, 
  Grid, 
  List, 
  Edit2, 
  Trash2, 
  MoreVertical, 
  Eye, 
  UserX,
  UserCheck,
  Mail,
  Phone,
  Calendar,
  Layers,
  Check,
  AlertTriangle,
  X
} from 'lucide-react';

export default function StudentView({ 
  students, 
  rooms, 
  onAddStudent, 
  onEditStudent, 
  onDeleteStudent 
}) {
  const [search, setSearch] = useState('');
  const [genderFilter, setGenderFilter] = useState('All');
  const [feeFilter, setFeeFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [viewMode, setViewMode] = useState('list'); // 'list' or 'grid'

  // Modals state
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);

  // Form states
  const [formData, setFormData] = useState({
    id: '',
    name: '',
    email: '',
    phone: '',
    rollNo: '',
    roomNo: '',
    gender: 'Male',
    status: 'Active',
    joinDate: new Date().toISOString().split('T')[0],
    feeStatus: 'Paid'
  });

  // Reset form helper
  const resetForm = () => {
    setFormData({
      id: '',
      name: '',
      email: '',
      phone: '',
      rollNo: '',
      roomNo: '',
      gender: 'Male',
      status: 'Active',
      joinDate: new Date().toISOString().split('T')[0],
      feeStatus: 'Paid'
    });
  };

  // Handle open Add Modal
  const openAddModal = () => {
    resetForm();
    setShowAddModal(true);
  };

  // Handle open Edit Modal
  const openEditModal = (student) => {
    setSelectedStudent(student);
    setFormData({ ...student });
    setShowEditModal(true);
  };

  // Handle open Delete Modal
  const openDeleteModal = (student) => {
    setSelectedStudent(student);
    setShowDeleteModal(true);
  };

  // Submit Add Student
  const handleAddSubmit = (e) => {
    e.preventDefault();
    const newStudent = {
      ...formData,
      id: `STU${String(students.length + 1).padStart(3, '0')}`
    };
    onAddStudent(newStudent);
    setShowAddModal(false);
    resetForm();
  };

  // Submit Edit Student
  const handleEditSubmit = (e) => {
    e.preventDefault();
    onEditStudent(formData);
    setShowEditModal(false);
    setSelectedStudent(null);
    resetForm();
  };

  // Confirm Delete Student
  const handleDeleteConfirm = () => {
    onDeleteStudent(selectedStudent.id);
    setShowDeleteModal(false);
    setSelectedStudent(null);
  };

  // Filtering Logic
  const filteredStudents = students.filter(student => {
    const matchesSearch = 
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.rollNo.toLowerCase().includes(search.toLowerCase()) ||
      (student.roomNo && student.roomNo.includes(search)) ||
      student.email.toLowerCase().includes(search.toLowerCase());
      
    const matchesGender = genderFilter === 'All' || student.gender === genderFilter;
    const matchesFee = feeFilter === 'All' || student.feeStatus === feeFilter;
    const matchesStatus = statusFilter === 'All' || student.status === statusFilter;

    return matchesSearch && matchesGender && matchesFee && matchesStatus;
  });

  const getFeeBadgeClass = (status) => {
    switch (status) {
      case 'Paid': return 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25';
      case 'Pending': return 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/25';
      case 'Overdue': return 'bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/25';
      default: return 'bg-charcoal-100 text-charcoal-600 dark:bg-charcoal-800 dark:text-charcoal-400';
    }
  };

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      {/* Header controls */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
        <div>
          <h2 className="text-xl font-bold text-charcoal-900 dark:text-white font-heading">Student Directory</h2>
          <p className="text-xs text-charcoal-400">Search, filter and manage hostel residents registers</p>
        </div>
        
        <button
          onClick={openAddModal}
          className="flex items-center gap-1.5 px-4 py-2 bg-brand-500 hover:bg-brand-600 text-charcoal-950 text-xs font-semibold rounded-xl shadow-sm transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add Student
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="glass-card rounded-2xl p-4 flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-charcoal-400" />
          <input
            type="text"
            placeholder="Search by name, roll no, room..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white dark:bg-charcoal-900 border border-charcoal-200 dark:border-charcoal-800 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all text-charcoal-900 dark:text-white"
          />
        </div>

        {/* Filters and layout toggle */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Gender */}
          <div className="flex items-center gap-1.5 bg-white dark:bg-charcoal-900 border border-charcoal-200 dark:border-charcoal-800 px-3 py-1.5 rounded-xl">
            <span className="text-[10px] font-bold text-charcoal-400 uppercase">Gender</span>
            <select
              value={genderFilter}
              onChange={(e) => setGenderFilter(e.target.value)}
              className="text-xs font-semibold bg-transparent text-charcoal-700 dark:text-charcoal-200 focus:outline-none cursor-pointer"
            >
              <option value="All">All</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>

          {/* Fee Status */}
          <div className="flex items-center gap-1.5 bg-white dark:bg-charcoal-900 border border-charcoal-200 dark:border-charcoal-800 px-3 py-1.5 rounded-xl">
            <span className="text-[10px] font-bold text-charcoal-400 uppercase">Fees</span>
            <select
              value={feeFilter}
              onChange={(e) => setFeeFilter(e.target.value)}
              className="text-xs font-semibold bg-transparent text-charcoal-700 dark:text-charcoal-200 focus:outline-none cursor-pointer"
            >
              <option value="All">All</option>
              <option value="Paid">Paid</option>
              <option value="Pending">Pending</option>
              <option value="Overdue">Overdue</option>
            </select>
          </div>

          {/* Register Status */}
          <div className="flex items-center gap-1.5 bg-white dark:bg-charcoal-900 border border-charcoal-200 dark:border-charcoal-800 px-3 py-1.5 rounded-xl">
            <span className="text-[10px] font-bold text-charcoal-400 uppercase">Status</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="text-xs font-semibold bg-transparent text-charcoal-700 dark:text-charcoal-200 focus:outline-none cursor-pointer"
            >
              <option value="All">All</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>

          {/* View Mode Switcher */}
          <div className="flex rounded-xl border border-charcoal-200 dark:border-charcoal-800 bg-white dark:bg-charcoal-900 p-0.5 overflow-hidden">
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${viewMode === 'list' ? 'bg-charcoal-100 dark:bg-charcoal-850 text-brand-500' : 'text-charcoal-400 hover:text-charcoal-600'}`}
              title="List View"
            >
              <List className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${viewMode === 'grid' ? 'bg-charcoal-100 dark:bg-charcoal-850 text-brand-500' : 'text-charcoal-400 hover:text-charcoal-600'}`}
              title="Grid View"
            >
              <Grid className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Directory Content */}
      {filteredStudents.length === 0 ? (
        <div className="glass-card rounded-2xl p-16 text-center space-y-3">
          <UserX className="w-12 h-12 text-charcoal-300 dark:text-charcoal-700 mx-auto" />
          <h3 className="text-base font-bold text-charcoal-800 dark:text-white font-heading">No Residents Found</h3>
          <p className="text-xs text-charcoal-400 max-w-xs mx-auto">We couldn't find any residents matching your active search or filters. Try adjusting them.</p>
        </div>
      ) : viewMode === 'list' ? (
        /* List View (Table) */
        <div className="glass-card rounded-2xl overflow-hidden border border-charcoal-200/50 dark:border-charcoal-800/50 shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-charcoal-50/50 dark:bg-charcoal-900/50 border-b border-charcoal-200/50 dark:border-charcoal-800/50 text-[10px] font-bold text-charcoal-450 uppercase tracking-wider">
                  <th className="px-6 py-4">Student</th>
                  <th className="px-6 py-4">Roll Number</th>
                  <th className="px-6 py-4">Room No</th>
                  <th className="px-6 py-4">Gender</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Fees</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-charcoal-100 dark:divide-charcoal-800/50 text-xs">
                {filteredStudents.map((student) => (
                  <tr key={student.id} className="hover:bg-charcoal-50/30 dark:hover:bg-charcoal-900/20 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-brand-500/10 flex items-center justify-center font-bold text-brand-650 dark:text-brand-400 text-xs border border-brand-500/10">
                          {student.name.split(' ').map(n=>n[0]).join('')}
                        </div>
                        <div>
                          <p className="font-semibold text-charcoal-900 dark:text-white">{student.name}</p>
                          <p className="text-[10px] text-charcoal-400">{student.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-mono text-charcoal-600 dark:text-charcoal-300">{student.rollNo}</td>
                    <td className="px-6 py-4">
                      {student.roomNo ? (
                        <span className="font-semibold text-charcoal-800 dark:text-charcoal-200 bg-charcoal-100 dark:bg-charcoal-800 px-2 py-0.5 rounded-md text-[11px]">
                          Room {student.roomNo}
                        </span>
                      ) : (
                        <span className="text-[10px] text-amber-500 font-medium italic">Unallocated</span>
                      )}
                    </td>
                    <td className="px-6 py-4 font-medium text-charcoal-600 dark:text-charcoal-350">{student.gender}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        student.status === 'Active' 
                          ? 'bg-brand-500/10 text-brand-600 dark:text-brand-400' 
                          : 'bg-charcoal-100 text-charcoal-500 dark:bg-charcoal-800 dark:text-charcoal-400'
                      }`}>
                        <span className={`w-1 h-1 rounded-full ${student.status === 'Active' ? 'bg-brand-500' : 'bg-charcoal-400'}`}></span>
                        {student.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${getFeeBadgeClass(student.feeStatus)}`}>
                        {student.feeStatus}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-1.5">
                        <button
                          onClick={() => openEditModal(student)}
                          className="p-1.5 rounded-lg hover:bg-charcoal-100 dark:hover:bg-charcoal-800 text-charcoal-500 hover:text-charcoal-800 dark:hover:text-white transition-colors cursor-pointer"
                          title="Edit Profile"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => openDeleteModal(student)}
                          className="p-1.5 rounded-lg hover:bg-red-500/5 hover:text-red-550 dark:hover:bg-red-500/10 text-charcoal-400 hover:text-red-500 dark:hover:text-red-400 transition-colors cursor-pointer"
                          title="Remove Resident"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* Grid View */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredStudents.map((student) => (
            <div key={student.id} className="glass-card rounded-2xl p-5 flex flex-col justify-between space-y-4">
              {/* Header card details */}
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-brand-500/10 flex items-center justify-center font-bold text-brand-600 dark:text-brand-400 text-sm border border-brand-500/10">
                    {student.name.split(' ').map(n=>n[0]).join('')}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-charcoal-900 dark:text-white">{student.name}</h4>
                    <p className="text-[10px] text-charcoal-400 font-mono">{student.rollNo}</p>
                  </div>
                </div>
                
                <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${getFeeBadgeClass(student.feeStatus)}`}>
                  {student.feeStatus}
                </span>
              </div>

              {/* Contact & Room Details */}
              <div className="space-y-2 border-y border-charcoal-100 dark:border-charcoal-800/80 py-3 text-[11px] text-charcoal-500 dark:text-charcoal-400">
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-charcoal-400" />
                  <span className="truncate">{student.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-charcoal-400" />
                  <span>{student.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Layers className="w-3.5 h-3.5 text-charcoal-400" />
                  <span>Gender Block: <strong className="font-semibold text-charcoal-800 dark:text-charcoal-200">{student.gender}</strong></span>
                </div>
              </div>

              {/* Footer details & action buttons */}
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[9px] text-charcoal-400 uppercase tracking-wide block font-bold">Room Assigned</span>
                  {student.roomNo ? (
                    <span className="text-xs font-bold text-charcoal-800 dark:text-charcoal-250">
                      Room {student.roomNo}
                    </span>
                  ) : (
                    <span className="text-xs font-semibold text-amber-500 italic">Unallocated</span>
                  )}
                </div>

                <div className="flex gap-1">
                  <button
                    onClick={() => openEditModal(student)}
                    className="p-2 rounded-lg bg-charcoal-50 dark:bg-charcoal-900 text-charcoal-500 hover:text-charcoal-900 dark:hover:text-white border border-charcoal-200/50 dark:border-charcoal-800/50 transition-colors cursor-pointer"
                  >
                    <Edit2 className="w-3 h-3" />
                  </button>
                  <button
                    onClick={() => openDeleteModal(student)}
                    className="p-2 rounded-lg bg-charcoal-50 dark:bg-charcoal-900 text-charcoal-400 hover:text-red-500 border border-charcoal-200/50 dark:border-charcoal-800/50 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ADD STUDENT MODAL */}
      {showAddModal && (
        <div className="fixed inset-0 bg-charcoal-950/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-charcoal-900 border border-charcoal-200 dark:border-charcoal-850 rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden animate-fade-in">
            <div className="px-6 py-4 border-b border-charcoal-100 dark:border-charcoal-800 flex justify-between items-center">
              <h3 className="text-sm font-bold text-charcoal-900 dark:text-white font-heading">Register New Resident</h3>
              <button 
                onClick={() => setShowAddModal(false)}
                className="p-1 rounded-lg text-charcoal-400 hover:text-charcoal-700 dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <form onSubmit={handleAddSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full name */}
                <div>
                  <label className="block text-[10px] font-bold text-charcoal-450 uppercase mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-3.5 py-2.5 bg-charcoal-50 dark:bg-charcoal-950 border border-charcoal-200 dark:border-charcoal-850 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 text-charcoal-900 dark:text-white"
                    placeholder="e.g. Aarav Sharma"
                  />
                </div>

                {/* Roll number */}
                <div>
                  <label className="block text-[10px] font-bold text-charcoal-450 uppercase mb-1">Roll / ID Number</label>
                  <input
                    type="text"
                    required
                    value={formData.rollNo}
                    onChange={(e) => setFormData({...formData, rollNo: e.target.value})}
                    className="w-full px-3.5 py-2.5 bg-charcoal-50 dark:bg-charcoal-950 border border-charcoal-200 dark:border-charcoal-850 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 text-charcoal-900 dark:text-white"
                    placeholder="e.g. CS23B101"
                  />
                </div>

                {/* Email address */}
                <div>
                  <label className="block text-[10px] font-bold text-charcoal-450 uppercase mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-3.5 py-2.5 bg-charcoal-50 dark:bg-charcoal-950 border border-charcoal-200 dark:border-charcoal-850 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 text-charcoal-900 dark:text-white"
                    placeholder="name@university.edu"
                  />
                </div>

                {/* Phone number */}
                <div>
                  <label className="block text-[10px] font-bold text-charcoal-450 uppercase mb-1">Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full px-3.5 py-2.5 bg-charcoal-50 dark:bg-charcoal-950 border border-charcoal-200 dark:border-charcoal-850 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 text-charcoal-900 dark:text-white"
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>

                {/* Gender */}
                <div>
                  <label className="block text-[10px] font-bold text-charcoal-450 uppercase mb-1">Block / Gender</label>
                  <select
                    value={formData.gender}
                    onChange={(e) => setFormData({...formData, gender: e.target.value})}
                    className="w-full px-3.5 py-2.5 bg-charcoal-50 dark:bg-charcoal-950 border border-charcoal-200 dark:border-charcoal-850 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 text-charcoal-900 dark:text-white cursor-pointer"
                  >
                    <option value="Male">Male (Boys Block)</option>
                    <option value="Female">Female (Girls Block)</option>
                  </select>
                </div>

                {/* Room allocation */}
                <div>
                  <label className="block text-[10px] font-bold text-charcoal-450 uppercase mb-1">Room Assignment</label>
                  <select
                    value={formData.roomNo}
                    onChange={(e) => setFormData({...formData, roomNo: e.target.value})}
                    className="w-full px-3.5 py-2.5 bg-charcoal-50 dark:bg-charcoal-950 border border-charcoal-200 dark:border-charcoal-850 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 text-charcoal-900 dark:text-white cursor-pointer"
                  >
                    <option value="">Unallocated</option>
                    {rooms.map(r => (
                      <option key={r.roomNo} value={r.roomNo} disabled={r.status === 'Full' || r.status === 'Maintenance'}>
                        Room {r.roomNo} ({r.type} - {r.occupied}/{r.capacity} Occupied)
                      </option>
                    ))}
                  </select>
                </div>

                {/* Joining date */}
                <div>
                  <label className="block text-[10px] font-bold text-charcoal-450 uppercase mb-1">Joining Date</label>
                  <input
                    type="date"
                    required
                    value={formData.joinDate}
                    onChange={(e) => setFormData({...formData, joinDate: e.target.value})}
                    className="w-full px-3.5 py-2.5 bg-charcoal-50 dark:bg-charcoal-950 border border-charcoal-200 dark:border-charcoal-850 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 text-charcoal-900 dark:text-white cursor-pointer"
                  />
                </div>

                {/* Fee payment status */}
                <div>
                  <label className="block text-[10px] font-bold text-charcoal-450 uppercase mb-1">Fee Invoice Status</label>
                  <select
                    value={formData.feeStatus}
                    onChange={(e) => setFormData({...formData, feeStatus: e.target.value})}
                    className="w-full px-3.5 py-2.5 bg-charcoal-50 dark:bg-charcoal-950 border border-charcoal-200 dark:border-charcoal-850 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 text-charcoal-900 dark:text-white cursor-pointer"
                  >
                    <option value="Paid">Paid</option>
                    <option value="Pending">Pending</option>
                    <option value="Overdue">Overdue</option>
                  </select>
                </div>
              </div>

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
                  Save Resident
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EDIT STUDENT MODAL */}
      {showEditModal && (
        <div className="fixed inset-0 bg-charcoal-950/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-charcoal-900 border border-charcoal-200 dark:border-charcoal-850 rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden animate-fade-in">
            <div className="px-6 py-4 border-b border-charcoal-100 dark:border-charcoal-800 flex justify-between items-center">
              <h3 className="text-sm font-bold text-charcoal-900 dark:text-white font-heading">Edit Resident Profile</h3>
              <button 
                onClick={() => setShowEditModal(false)}
                className="p-1 rounded-lg text-charcoal-400 hover:text-charcoal-700 dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <form onSubmit={handleEditSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full name */}
                <div>
                  <label className="block text-[10px] font-bold text-charcoal-450 uppercase mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-3.5 py-2.5 bg-charcoal-50 dark:bg-charcoal-950 border border-charcoal-200 dark:border-charcoal-850 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 text-charcoal-900 dark:text-white"
                  />
                </div>

                {/* Roll number */}
                <div>
                  <label className="block text-[10px] font-bold text-charcoal-450 uppercase mb-1">Roll / ID Number</label>
                  <input
                    type="text"
                    required
                    value={formData.rollNo}
                    disabled
                    className="w-full px-3.5 py-2.5 bg-charcoal-100 dark:bg-charcoal-800 border border-charcoal-200 dark:border-charcoal-850 rounded-xl text-xs text-charcoal-400 cursor-not-allowed font-mono"
                  />
                </div>

                {/* Email address */}
                <div>
                  <label className="block text-[10px] font-bold text-charcoal-450 uppercase mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-3.5 py-2.5 bg-charcoal-50 dark:bg-charcoal-950 border border-charcoal-200 dark:border-charcoal-850 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 text-charcoal-900 dark:text-white"
                  />
                </div>

                {/* Phone number */}
                <div>
                  <label className="block text-[10px] font-bold text-charcoal-450 uppercase mb-1">Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full px-3.5 py-2.5 bg-charcoal-50 dark:bg-charcoal-950 border border-charcoal-200 dark:border-charcoal-850 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 text-charcoal-900 dark:text-white"
                  />
                </div>

                {/* Gender */}
                <div>
                  <label className="block text-[10px] font-bold text-charcoal-450 uppercase mb-1">Gender</label>
                  <select
                    value={formData.gender}
                    onChange={(e) => setFormData({...formData, gender: e.target.value})}
                    className="w-full px-3.5 py-2.5 bg-charcoal-50 dark:bg-charcoal-950 border border-charcoal-200 dark:border-charcoal-850 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 text-charcoal-900 dark:text-white cursor-pointer"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>

                {/* Room allocation */}
                <div>
                  <label className="block text-[10px] font-bold text-charcoal-450 uppercase mb-1">Room Assignment</label>
                  <select
                    value={formData.roomNo}
                    onChange={(e) => setFormData({...formData, roomNo: e.target.value})}
                    className="w-full px-3.5 py-2.5 bg-charcoal-50 dark:bg-charcoal-950 border border-charcoal-200 dark:border-charcoal-850 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 text-charcoal-900 dark:text-white cursor-pointer"
                  >
                    <option value="">Unallocated</option>
                    {rooms.map(r => (
                      <option key={r.roomNo} value={r.roomNo} disabled={r.roomNo !== selectedStudent?.roomNo && (r.status === 'Full' || r.status === 'Maintenance')}>
                        Room {r.roomNo} ({r.type} - {r.occupied}/{r.capacity} Occupied)
                      </option>
                    ))}
                  </select>
                </div>

                {/* Register status */}
                <div>
                  <label className="block text-[10px] font-bold text-charcoal-450 uppercase mb-1">Resident Status</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({...formData, status: e.target.value})}
                    className="w-full px-3.5 py-2.5 bg-charcoal-50 dark:bg-charcoal-950 border border-charcoal-200 dark:border-charcoal-850 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 text-charcoal-900 dark:text-white cursor-pointer"
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>

                {/* Fee payment status */}
                <div>
                  <label className="block text-[10px] font-bold text-charcoal-450 uppercase mb-1">Fee Invoice Status</label>
                  <select
                    value={formData.feeStatus}
                    onChange={(e) => setFormData({...formData, feeStatus: e.target.value})}
                    className="w-full px-3.5 py-2.5 bg-charcoal-50 dark:bg-charcoal-950 border border-charcoal-200 dark:border-charcoal-850 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 text-charcoal-900 dark:text-white cursor-pointer"
                  >
                    <option value="Paid">Paid</option>
                    <option value="Pending">Pending</option>
                    <option value="Overdue">Overdue</option>
                  </select>
                </div>
              </div>

              <div className="pt-4 border-t border-charcoal-150 dark:border-charcoal-800 flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowEditModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-charcoal-500 hover:text-charcoal-800 dark:hover:text-white bg-charcoal-100 dark:bg-charcoal-800 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-brand-500 hover:bg-brand-600 text-charcoal-950 shadow-sm cursor-pointer"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-charcoal-950/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-charcoal-900 border border-charcoal-200 dark:border-charcoal-850 rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-fade-in">
            <div className="p-6 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-red-500/10 text-red-500 border border-red-500/20 flex items-center justify-center mx-auto">
                <AlertTriangle className="w-5 h-5" />
              </div>
              
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-charcoal-900 dark:text-white font-heading">Delete Resident Account?</h3>
                <p className="text-xs text-charcoal-400">
                  Are you sure you want to remove <strong className="text-charcoal-700 dark:text-charcoal-200">{selectedStudent?.name}</strong> from the database? This action cannot be undone.
                </p>
              </div>

              <div className="pt-4 border-t border-charcoal-100 dark:border-charcoal-800 flex justify-center gap-2.5">
                <button
                  onClick={() => setShowDeleteModal(false)}
                  className="px-4 py-2 bg-charcoal-100 hover:bg-charcoal-200 dark:bg-charcoal-800 dark:hover:bg-charcoal-750 text-charcoal-700 dark:text-charcoal-200 text-xs font-semibold rounded-xl cursor-pointer"
                >
                  No, Keep Resident
                </button>
                <button
                  onClick={handleDeleteConfirm}
                  className="px-4 py-2 bg-red-500 hover:bg-red-650 text-white text-xs font-semibold rounded-xl shadow-sm cursor-pointer"
                >
                  Yes, Remove
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
