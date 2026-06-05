import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import LoginView from './components/LoginView';
import DashboardView from './components/DashboardView';
import StudentView from './components/StudentView';
import RoomView from './components/RoomView';
import ComplaintView from './components/ComplaintView';
import FeeView from './components/FeeView';
import NoticeView from './components/NoticeView';
import SettingsView from './components/SettingsView';

import {
  initialStudents,
  initialRooms,
  initialComplaints,
  initialPayments,
  initialAnnouncements,
  initialSettings
} from './data/mockData';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [theme, setTheme] = useState('dark');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Application Data States
  const [students, setStudents] = useState(initialStudents);
  const [rooms, setRooms] = useState(initialRooms);
  const [complaints, setComplaints] = useState(initialComplaints);
  const [payments, setPayments] = useState(initialPayments);
  const [announcements, setAnnouncements] = useState(initialAnnouncements);
  const [settings, setSettings] = useState(initialSettings);

  // Notification Banner Triggers
  const [notifications, setNotifications] = useState([
    { id: 1, type: 'complaint', text: 'New complaint "WiFi intermittent connection" logged by Room 101', time: '2 hours ago' },
    { id: 2, type: 'payment', text: 'Invoice payment for Kabir Verma (Room 101) is overdue', time: '1 day ago' },
    { id: 3, type: 'system', text: 'Curfew set at 22:00 has been successfully synchronized', time: '2 days ago' }
  ]);

  // Synchronize Theme Class with Document Elements
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  // ----------------------------------------------------
  // CRUD Actions
  // ----------------------------------------------------

  const handleAddStudent = (newStudent) => {
    setStudents(prev => [...prev, newStudent]);
    
    // Allocate bed if roomNo is provided
    if (newStudent.roomNo) {
      setRooms(prevRooms => prevRooms.map(room => {
        if (room.roomNo === newStudent.roomNo) {
          const nextOccupied = Math.min(room.capacity, room.occupied + 1);
          return {
            ...room,
            occupied: nextOccupied,
            students: [...room.students, newStudent.id],
            status: nextOccupied >= room.capacity ? 'Full' : 'Available'
          };
        }
        return room;
      }));
    }
  };

  const handleEditStudent = (updatedStudent) => {
    const oldStudent = students.find(s => s.id === updatedStudent.id);
    setStudents(prev => prev.map(s => s.id === updatedStudent.id ? updatedStudent : s));

    // If room allocation changed
    if (oldStudent && oldStudent.roomNo !== updatedStudent.roomNo) {
      setRooms(prevRooms => prevRooms.map(room => {
        let updatedRoom = { ...room };
        
        // Deallocate from old room
        if (oldStudent.roomNo && room.roomNo === oldStudent.roomNo) {
          const nextOccupied = Math.max(0, room.occupied - 1);
          updatedRoom = {
            ...updatedRoom,
            occupied: nextOccupied,
            students: room.students.filter(id => id !== updatedStudent.id),
            status: room.status === 'Maintenance' ? 'Maintenance' : 'Available'
          };
        }
        
        // Allocate to new room
        if (updatedStudent.roomNo && room.roomNo === updatedStudent.roomNo) {
          const nextOccupied = Math.min(room.capacity, room.occupied + 1);
          updatedRoom = {
            ...updatedRoom,
            occupied: nextOccupied,
            students: [...room.students, updatedStudent.id],
            status: room.status === 'Maintenance' ? 'Maintenance' : (nextOccupied >= room.capacity ? 'Full' : 'Available')
          };
        }
        
        return updatedRoom;
      }));
    }
  };

  const handleDeleteStudent = (studentId) => {
    const student = students.find(s => s.id === studentId);
    setStudents(prev => prev.filter(s => s.id !== studentId));

    // Deallocate from room
    if (student && student.roomNo) {
      setRooms(prevRooms => prevRooms.map(room => {
        if (room.roomNo === student.roomNo) {
          const nextOccupied = Math.max(0, room.occupied - 1);
          return {
            ...room,
            occupied: nextOccupied,
            students: room.students.filter(id => id !== studentId),
            status: room.status === 'Maintenance' ? 'Maintenance' : 'Available'
          };
        }
        return room;
      }));
    }
  };

  const handleAllocateRoom = (roomNo, studentId) => {
    setStudents(prev => prev.map(s => s.id === studentId ? { ...s, roomNo } : s));
    setRooms(prevRooms => prevRooms.map(room => {
      if (room.roomNo === roomNo) {
        const nextOccupied = Math.min(room.capacity, room.occupied + 1);
        return {
          ...room,
          occupied: nextOccupied,
          students: [...room.students, studentId],
          status: nextOccupied >= room.capacity ? 'Full' : 'Available'
        };
      }
      return room;
    }));
  };

  const handleDeallocateRoom = (roomNo, studentId) => {
    setStudents(prev => prev.map(s => s.id === studentId ? { ...s, roomNo: '' } : s));
    setRooms(prevRooms => prevRooms.map(room => {
      if (room.roomNo === roomNo) {
        const nextOccupied = Math.max(0, room.occupied - 1);
        return {
          ...room,
          occupied: nextOccupied,
          students: room.students.filter(id => id !== studentId),
          status: room.status === 'Maintenance' ? 'Maintenance' : 'Available'
        };
      }
      return room;
    }));
  };

  const handleUpdateComplaintStatus = (ticketId, status) => {
    setComplaints(prev => prev.map(ticket => {
      if (ticket.id === ticketId) {
        return { ...ticket, status };
      }
      return ticket;
    }));

    // If resolved, add notification
    if (status === 'Resolved') {
      setNotifications(prev => [
        { id: Date.now(), type: 'system', text: `Support ticket ${ticketId} has been resolved`, time: 'Just now' },
        ...prev
      ]);
    }
  };

  const handleAddComplaintReply = (ticketId, reply) => {
    setComplaints(prev => prev.map(ticket => {
      if (ticket.id === ticketId) {
        return {
          ...ticket,
          replies: [...ticket.replies, reply]
        };
      }
      return ticket;
    }));
  };

  const handleMarkPaymentPaid = (paymentId) => {
    let studentName = '';
    setPayments(prev => prev.map(p => {
      if (p.id === paymentId) {
        studentName = p.studentName;
        return {
          ...p,
          status: 'Paid',
          paidDate: new Date().toISOString().split('T')[0]
        };
      }
      return p;
    }));

    // Update student invoice register status
    if (studentName) {
      setStudents(prev => prev.map(s => {
        if (s.name === studentName) {
          return { ...s, feeStatus: 'Paid' };
        }
        return s;
      }));
    }
  };

  const handleGenerateInvoice = (newInvoice) => {
    setPayments(prev => [newInvoice, ...prev]);
    
    // Update student payment alert status
    setStudents(prev => prev.map(s => {
      if (s.name === newInvoice.studentName) {
        return { ...s, feeStatus: 'Pending' };
      }
      return s;
    }));

    setNotifications(prev => [
      { id: Date.now(), type: 'payment', text: `New invoice ${newInvoice.id} generated for ${newInvoice.studentName}`, time: 'Just now' },
      ...prev
    ]);
  };

  const handleAddAnnouncement = (newNotice) => {
    setAnnouncements(prev => [newNotice, ...prev]);

    setNotifications(prev => [
      { id: Date.now(), type: 'system', text: `Bulletin: "${newNotice.title}" published`, time: 'Just now' },
      ...prev
    ]);
  };

  const handleDeleteAnnouncement = (noticeId) => {
    setAnnouncements(prev => prev.filter(notice => notice.id !== noticeId));
  };

  const handleUpdateSettings = (newSettings) => {
    setSettings(newSettings);
  };

  // ----------------------------------------------------
  // View Routing
  // ----------------------------------------------------
  
  const renderActiveView = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <DashboardView
            students={students}
            rooms={rooms}
            complaints={complaints}
            payments={payments}
            announcements={announcements}
            setActiveTab={setActiveTab}
          />
        );
      case 'students':
        return (
          <StudentView
            students={students}
            rooms={rooms}
            onAddStudent={handleAddStudent}
            onEditStudent={handleEditStudent}
            onDeleteStudent={handleDeleteStudent}
          />
        );
      case 'rooms':
        return (
          <RoomView
            rooms={rooms}
            students={students}
            onAllocateRoom={handleAllocateRoom}
            onDeallocateRoom={handleDeallocateRoom}
          />
        );
      case 'complaints':
        return (
          <ComplaintView
            complaints={complaints}
            onUpdateComplaintStatus={handleUpdateComplaintStatus}
            onAddComplaintReply={handleAddComplaintReply}
          />
        );
      case 'fees':
        return (
          <FeeView
            payments={payments}
            students={students}
            onMarkPaymentPaid={handleMarkPaymentPaid}
            onGenerateInvoice={handleGenerateInvoice}
          />
        );
      case 'notices':
        return (
          <NoticeView
            announcements={announcements}
            onAddAnnouncement={handleAddAnnouncement}
            onDeleteAnnouncement={handleDeleteAnnouncement}
          />
        );
      case 'settings':
        return (
          <SettingsView
            settings={settings}
            onUpdateSettings={handleUpdateSettings}
            theme={theme}
            toggleTheme={toggleTheme}
          />
        );
      default:
        return <div className="p-6 text-xs text-charcoal-400">View not found</div>;
    }
  };

  // If not logged in, show Auth Gate
  if (!isLoggedIn) {
    return <LoginView onLogin={() => setIsLoggedIn(true)} />;
  }

  // Count active stats for Sidebar Badges
  const pendingComplaintsCount = complaints.filter(c => c.status === 'Pending').length;
  const pendingFeesCount = payments.filter(p => p.status === 'Pending' || p.status === 'Overdue').length;

  return (
    <div className="flex bg-charcoal-50 dark:bg-charcoal-950 text-charcoal-900 dark:text-charcoal-50 min-h-screen relative overflow-x-hidden">
      {/* Sidebar Backdrop Overlay on Mobile */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-charcoal-950/45 backdrop-blur-xs z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar Navigation */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onLogout={() => setIsLoggedIn(false)}
        pendingComplaintsCount={pendingComplaintsCount}
        pendingFeesCount={pendingFeesCount}
        hostelName={settings.hostelName}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      {/* Main Panel Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar
          activeTab={activeTab}
          theme={theme}
          toggleTheme={toggleTheme}
          notifications={notifications}
          onMenuClick={() => setSidebarOpen(true)}
        />
        
        <main className="flex-1 overflow-y-auto max-h-[calc(100vh-4rem)]">
          {renderActiveView()}
        </main>
      </div>
    </div>
  );
}
