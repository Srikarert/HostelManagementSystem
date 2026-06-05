import React, { useState } from 'react';
import { 
  Bed, 
  Home, 
  Plus, 
  Users, 
  CheckCircle, 
  XCircle, 
  Wrench, 
  Filter, 
  ChevronRight, 
  ArrowRight,
  ShieldCheck,
  Search,
  X,
  UserCheck
} from 'lucide-react';

export default function RoomView({ 
  rooms, 
  students, 
  onAllocateRoom, 
  onDeallocateRoom 
}) {
  const [selectedBlock, setSelectedBlock] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedType, setSelectedType] = useState('All');

  // Modal State
  const [showAllocateModal, setShowAllocateModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState(null);

  // Allocation Form State
  const [allocationStudentId, setAllocationStudentId] = useState('');

  // Filtering Rooms
  const filteredRooms = rooms.filter(room => {
    const matchesBlock = selectedBlock === 'All' || room.block.includes(selectedBlock);
    const matchesStatus = selectedStatus === 'All' || room.status === selectedStatus;
    const matchesType = selectedType === 'All' || room.type === selectedType;
    return matchesBlock && matchesStatus && matchesType;
  });

  // Calculate statistics
  const totalBeds = rooms.reduce((acc, r) => acc + r.capacity, 0);
  const occupiedBeds = rooms.reduce((acc, r) => acc + r.occupied, 0);
  const availableBeds = totalBeds - occupiedBeds;
  const maintenanceRooms = rooms.filter(r => r.status === 'Maintenance').length;

  // Find unallocated students
  const unallocatedStudents = students.filter(s => !s.roomNo && s.status === 'Active');

  const getStatusBadge = (status, occupied, capacity) => {
    switch (status) {
      case 'Full':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-red-500/10 text-red-650 dark:text-red-400 border border-red-500/25">
            <XCircle className="w-3 h-3" />
            Full
          </span>
        );
      case 'Maintenance':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/25">
            <Wrench className="w-3 h-3" />
            Maintenance
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25">
            <CheckCircle className="w-3 h-3" />
            {capacity - occupied} Available
          </span>
        );
    }
  };

  const handleOpenAllocate = (room) => {
    setSelectedRoom(room);
    setAllocationStudentId('');
    setShowAllocateModal(true);
  };

  const handleOpenDetails = (room) => {
    setSelectedRoom(room);
    setShowDetailsModal(true);
  };

  const handleAllocateSubmit = (e) => {
    e.preventDefault();
    if (!allocationStudentId || !selectedRoom) return;

    onAllocateRoom(selectedRoom.roomNo, allocationStudentId);
    setShowAllocateModal(false);
    
    // If details modal was open, refresh the selected room ref
    if (showDetailsModal) {
      const updatedRoom = rooms.find(r => r.roomNo === selectedRoom.roomNo);
      // Wait for React to apply state or fetch it
      setSelectedRoom({
        ...updatedRoom,
        occupied: updatedRoom.occupied + 1,
        students: [...updatedRoom.students, allocationStudentId]
      });
    }
  };

  const handleDeallocateClick = (studentId) => {
    if (!selectedRoom) return;
    onDeallocateRoom(selectedRoom.roomNo, studentId);
    
    // Update local state copy to immediately reflect in details modal
    setSelectedRoom(prev => ({
      ...prev,
      occupied: prev.occupied - 1,
      students: prev.students.filter(id => id !== studentId),
      status: prev.occupied - 1 === 0 ? 'Available' : 'Available'
    }));
  };

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      {/* Header section */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
        <div>
          <h2 className="text-xl font-bold text-charcoal-900 dark:text-white font-heading">Room Register</h2>
          <p className="text-xs text-charcoal-400">Allocate beds, track bed space capacities and monitor blocks status</p>
        </div>
      </div>

      {/* Grid Quick Capacity Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-5">
        <div className="glass-card rounded-2xl p-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-charcoal-400 uppercase tracking-wider block">Total Bed Spaces</span>
            <span className="text-xl font-bold text-charcoal-900 dark:text-white font-heading">{totalBeds} Beds</span>
          </div>
          <div className="w-9 h-9 rounded-xl bg-charcoal-100 dark:bg-charcoal-800 text-charcoal-600 dark:text-charcoal-350 flex items-center justify-center border border-charcoal-200/50 dark:border-charcoal-700/50">
            <Bed className="w-4 h-4" />
          </div>
        </div>

        <div className="glass-card rounded-2xl p-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-charcoal-400 uppercase tracking-wider block">Occupied Beds</span>
            <span className="text-xl font-bold text-brand-650 dark:text-brand-400 font-heading">{occupiedBeds} Beds</span>
          </div>
          <div className="w-9 h-9 rounded-xl bg-brand-500/10 text-brand-500 flex items-center justify-center border border-brand-500/20">
            <Users className="w-4 h-4" />
          </div>
        </div>

        <div className="glass-card rounded-2xl p-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-charcoal-400 uppercase tracking-wider block">Beds Available</span>
            <span className="text-xl font-bold text-emerald-500 font-heading">{availableBeds} Beds</span>
          </div>
          <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center border border-emerald-500/20">
            <CheckCircle className="w-4 h-4" />
          </div>
        </div>

        <div className="glass-card rounded-2xl p-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-charcoal-400 uppercase tracking-wider block">Maintenance Rooms</span>
            <span className="text-xl font-bold text-amber-500 font-heading">{maintenanceRooms} Rooms</span>
          </div>
          <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center border border-amber-500/20">
            <Wrench className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Filter and Settings Panel */}
      <div className="glass-card rounded-2xl p-4 flex flex-wrap gap-4 items-center justify-between">
        <div className="flex flex-wrap items-center gap-3">
          {/* Block filter */}
          <div className="flex items-center gap-1.5 bg-white dark:bg-charcoal-900 border border-charcoal-200 dark:border-charcoal-800 px-3 py-1.5 rounded-xl">
            <span className="text-[10px] font-bold text-charcoal-400 uppercase">Block</span>
            <select
              value={selectedBlock}
              onChange={(e) => setSelectedBlock(e.target.value)}
              className="text-xs font-semibold bg-transparent text-charcoal-700 dark:text-charcoal-200 focus:outline-none cursor-pointer"
            >
              <option value="All">All Blocks</option>
              <option value="A">Block A (Boys)</option>
              <option value="B">Block B (Girls)</option>
            </select>
          </div>

          {/* Status filter */}
          <div className="flex items-center gap-1.5 bg-white dark:bg-charcoal-900 border border-charcoal-200 dark:border-charcoal-800 px-3 py-1.5 rounded-xl">
            <span className="text-[10px] font-bold text-charcoal-400 uppercase">Availability</span>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="text-xs font-semibold bg-transparent text-charcoal-700 dark:text-charcoal-200 focus:outline-none cursor-pointer"
            >
              <option value="All">All Rooms</option>
              <option value="Available">Available Only</option>
              <option value="Full">Full Only</option>
              <option value="Maintenance">Maintenance</option>
            </select>
          </div>

          {/* Type filter */}
          <div className="flex items-center gap-1.5 bg-white dark:bg-charcoal-900 border border-charcoal-200 dark:border-charcoal-800 px-3 py-1.5 rounded-xl">
            <span className="text-[10px] font-bold text-charcoal-400 uppercase">Type</span>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="text-xs font-semibold bg-transparent text-charcoal-700 dark:text-charcoal-200 focus:outline-none cursor-pointer"
            >
              <option value="All">All Types</option>
              <option value="Single">Single Sharing</option>
              <option value="Double">Double Sharing</option>
              <option value="Triple">Triple Sharing</option>
            </select>
          </div>
        </div>

        <span className="text-[11px] text-charcoal-400 font-semibold">
          Showing {filteredRooms.length} Rooms
        </span>
      </div>

      {/* Grid of rooms */}
      {filteredRooms.length === 0 ? (
        <div className="glass-card rounded-2xl p-16 text-center space-y-3">
          <Home className="w-12 h-12 text-charcoal-300 dark:text-charcoal-700 mx-auto" />
          <h3 className="text-base font-bold text-charcoal-800 dark:text-white font-heading">No Rooms Match Criteria</h3>
          <p className="text-xs text-charcoal-400 max-w-xs mx-auto">Try clearing your filters or select a different residential block.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {filteredRooms.map((room) => {
            const isFull = room.status === 'Full';
            const isMaint = room.status === 'Maintenance';
            const percentFilled = Math.round((room.occupied / room.capacity) * 100);

            return (
              <div 
                key={room.roomNo} 
                className="glass-card rounded-2xl p-5 flex flex-col justify-between space-y-4 hover:border-brand-500/30 transition-all duration-300"
              >
                {/* Header card details */}
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-base font-bold text-charcoal-900 dark:text-white">Room {room.roomNo}</h4>
                    <span className="text-[10px] text-charcoal-400 font-semibold">{room.block}</span>
                  </div>
                  {getStatusBadge(room.status, room.occupied, room.capacity)}
                </div>

                {/* Progress bar */}
                {!isMaint && (
                  <div className="space-y-1">
                    <div className="flex justify-between items-center text-[10px] font-semibold text-charcoal-500">
                      <span>Beds Occupancy</span>
                      <span>{room.occupied}/{room.capacity} beds</span>
                    </div>
                    <div className="w-full h-1.5 bg-charcoal-100 dark:bg-charcoal-800 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${isFull ? 'bg-red-500' : 'bg-brand-500'}`} 
                        style={{ width: `${percentFilled}%` }}
                      ></div>
                    </div>
                  </div>
                )}

                {/* Details layout */}
                <div className="flex items-center justify-between text-xs pt-1">
                  <div>
                    <span className="text-[9px] text-charcoal-400 uppercase tracking-wider block font-bold">Room Type</span>
                    <span className="font-semibold text-charcoal-800 dark:text-charcoal-200">{room.type}</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-charcoal-400 uppercase tracking-wider block font-bold">Monthly Rent</span>
                    <span className="font-semibold text-charcoal-800 dark:text-charcoal-200">${room.rent}</span>
                  </div>
                </div>

                {/* Card Action Buttons */}
                <div className="flex gap-2 pt-2 border-t border-charcoal-100 dark:border-charcoal-800/80">
                  <button
                    onClick={() => handleOpenDetails(room)}
                    className="flex-1 py-1.5 rounded-lg bg-charcoal-50 dark:bg-charcoal-800/60 border border-charcoal-200/50 dark:border-charcoal-800 text-charcoal-600 dark:text-charcoal-200 hover:text-charcoal-900 dark:hover:text-white font-semibold text-[11px] text-center transition-colors cursor-pointer"
                  >
                    View Details
                  </button>
                  
                  {!isFull && !isMaint && (
                    <button
                      onClick={() => handleOpenAllocate(room)}
                      className="flex-1 py-1.5 rounded-lg bg-brand-500 hover:bg-brand-600 text-charcoal-950 font-semibold text-[11px] text-center shadow-sm transition-colors cursor-pointer"
                    >
                      Assign Bed
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ROOM DETAILS MODAL */}
      {showDetailsModal && selectedRoom && (
        <div className="fixed inset-0 bg-charcoal-950/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-charcoal-900 border border-charcoal-200 dark:border-charcoal-850 rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-fade-in">
            <div className="px-6 py-4 border-b border-charcoal-100 dark:border-charcoal-800 flex justify-between items-center">
              <div>
                <h3 className="text-sm font-bold text-charcoal-900 dark:text-white font-heading">Room {selectedRoom.roomNo} Details</h3>
                <p className="text-[10px] text-charcoal-400 font-semibold">{selectedRoom.block} block • {selectedRoom.type} Sharing</p>
              </div>
              <button 
                onClick={() => setShowDetailsModal(false)}
                className="p-1 rounded-lg text-charcoal-400 hover:text-charcoal-700 dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              {/* Stats overview */}
              <div className="grid grid-cols-2 gap-4 p-4 bg-charcoal-50 dark:bg-charcoal-950 border border-charcoal-200/50 dark:border-charcoal-850 rounded-xl">
                <div>
                  <span className="text-[9px] text-charcoal-400 uppercase tracking-wider block font-bold">Allocated Bedspace</span>
                  <span className="text-sm font-bold text-charcoal-800 dark:text-white">{selectedRoom.occupied} / {selectedRoom.capacity} Beds</span>
                </div>
                <div>
                  <span className="text-[9px] text-charcoal-400 uppercase tracking-wider block font-bold">Pricing tier</span>
                  <span className="text-sm font-bold text-brand-650 dark:text-brand-400">${selectedRoom.rent} / month</span>
                </div>
              </div>

              {/* Resident directory */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-charcoal-900 dark:text-white">Current Residents</h4>
                
                {selectedRoom.students.length === 0 ? (
                  <div className="py-6 text-center text-xs text-charcoal-400 italic">
                    No residents allocated to this room yet.
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {selectedRoom.students.map(studentId => {
                      const student = students.find(s => s.id === studentId);
                      if (!student) return null;
                      
                      return (
                        <div key={studentId} className="flex items-center justify-between p-3 bg-white dark:bg-charcoal-900 border border-charcoal-200 dark:border-charcoal-800/80 rounded-xl">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-brand-500/10 flex items-center justify-center font-bold text-brand-500 text-xs">
                              {student.name.split(' ').map(n=>n[0]).join('')}
                            </div>
                            <div>
                              <p className="text-xs font-semibold text-charcoal-950 dark:text-white">{student.name}</p>
                              <p className="text-[9px] text-charcoal-400 font-mono">{student.rollNo}</p>
                            </div>
                          </div>
                          
                          <button
                            onClick={() => handleDeallocateClick(studentId)}
                            className="text-[10px] font-bold text-red-500 hover:text-red-650 dark:hover:text-red-400 bg-red-500/5 hover:bg-red-500/10 px-2 py-1 rounded-lg border border-red-500/10 transition-colors cursor-pointer"
                          >
                            Deallocate
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Action buttons */}
              <div className="pt-4 border-t border-charcoal-150 dark:border-charcoal-800 flex justify-end gap-2.5">
                <button
                  onClick={() => setShowDetailsModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-charcoal-500 hover:text-charcoal-800 dark:hover:text-white bg-charcoal-100 dark:bg-charcoal-800 cursor-pointer"
                >
                  Close
                </button>
                
                {selectedRoom.occupied < selectedRoom.capacity && selectedRoom.status !== 'Maintenance' && (
                  <button
                    onClick={() => {
                      setShowDetailsModal(false);
                      handleOpenAllocate(selectedRoom);
                    }}
                    className="px-4 py-2 rounded-xl text-xs font-semibold bg-brand-500 hover:bg-brand-600 text-charcoal-950 shadow-sm cursor-pointer"
                  >
                    Allocate Bed
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ALLOCATE BED MODAL */}
      {showAllocateModal && selectedRoom && (
        <div className="fixed inset-0 bg-charcoal-950/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-charcoal-900 border border-charcoal-200 dark:border-charcoal-850 rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-fade-in">
            <div className="px-6 py-4 border-b border-charcoal-100 dark:border-charcoal-800 flex justify-between items-center">
              <div>
                <h3 className="text-sm font-bold text-charcoal-900 dark:text-white font-heading">Allocate Room {selectedRoom.roomNo}</h3>
                <p className="text-[10px] text-charcoal-400 font-semibold">{selectedRoom.block} block • {selectedRoom.occupied}/{selectedRoom.capacity} Beds Filled</p>
              </div>
              <button 
                onClick={() => setShowAllocateModal(false)}
                className="p-1 rounded-lg text-charcoal-400 hover:text-charcoal-700 dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <form onSubmit={handleAllocateSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-charcoal-450 uppercase mb-1">Select Student</label>
                
                {unallocatedStudents.length === 0 ? (
                  <div className="p-4 bg-amber-500/5 text-amber-500 border border-amber-500/10 rounded-xl text-xs flex gap-2">
                    <XCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span>No unallocated students are registered. Please add a student with no room assignment first.</span>
                  </div>
                ) : (
                  <select
                    required
                    value={allocationStudentId}
                    onChange={(e) => setAllocationStudentId(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-charcoal-50 dark:bg-charcoal-950 border border-charcoal-200 dark:border-charcoal-850 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 text-charcoal-900 dark:text-white cursor-pointer"
                  >
                    <option value="">Choose resident to allocate...</option>
                    {unallocatedStudents.map(student => (
                      <option key={student.id} value={student.id}>
                        {student.name} ({student.rollNo} - {student.gender})
                      </option>
                    ))}
                  </select>
                )}
              </div>

              <div className="pt-4 border-t border-charcoal-150 dark:border-charcoal-800 flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowAllocateModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-charcoal-500 hover:text-charcoal-800 dark:hover:text-white bg-charcoal-100 dark:bg-charcoal-800 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!allocationStudentId}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-brand-500 hover:bg-brand-600 text-charcoal-950 shadow-sm cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Allocate Student
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
