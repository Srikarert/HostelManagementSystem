export const initialStudents = [
  {
    id: "STU001",
    name: "Aarav Sharma",
    email: "aarav.sharma@example.com",
    phone: "+91 98765 43210",
    rollNo: "CS23B101",
    roomNo: "101",
    status: "Active",
    gender: "Male",
    joinDate: "2024-08-15",
    feeStatus: "Paid"
  },
  {
    id: "STU002",
    name: "Ananya Iyer",
    email: "ananya.iyer@example.com",
    phone: "+91 91234 56789",
    rollNo: "EE23B204",
    roomNo: "202",
    status: "Active",
    gender: "Female",
    joinDate: "2024-08-16",
    feeStatus: "Paid"
  },
  {
    id: "STU003",
    name: "Vikram Malhotra",
    email: "vikram.m@example.com",
    phone: "+91 93456 78901",
    rollNo: "ME22B311",
    roomNo: "103",
    status: "Active",
    gender: "Male",
    joinDate: "2023-07-20",
    feeStatus: "Pending"
  },
  {
    id: "STU004",
    name: "Riya Sen",
    email: "riya.sen@example.com",
    phone: "+91 94567 89012",
    rollNo: "EC23B156",
    roomNo: "204",
    status: "Active",
    gender: "Female",
    joinDate: "2024-08-15",
    feeStatus: "Paid"
  },
  {
    id: "STU005",
    name: "Kabir Verma",
    email: "kabir.v@example.com",
    phone: "+91 95678 90123",
    rollNo: "CE24B045",
    roomNo: "101",
    status: "Active",
    gender: "Male",
    joinDate: "2025-01-10",
    feeStatus: "Overdue"
  },
  {
    id: "STU006",
    name: "Diya Patel",
    email: "diya.patel@example.com",
    phone: "+91 96789 01234",
    rollNo: "IT23B402",
    roomNo: "202",
    status: "Active",
    gender: "Female",
    joinDate: "2024-08-18",
    feeStatus: "Paid"
  },
  {
    id: "STU007",
    name: "Rohan Das",
    email: "rohan.das@example.com",
    phone: "+91 97890 12345",
    rollNo: "CS24B112",
    roomNo: "105",
    status: "Inactive",
    gender: "Male",
    joinDate: "2024-08-20",
    feeStatus: "Paid"
  },
  {
    id: "STU008",
    name: "Meera Nair",
    email: "meera.nair@example.com",
    phone: "+91 98901 23456",
    rollNo: "CH22B088",
    roomNo: "206",
    status: "Active",
    gender: "Female",
    joinDate: "2023-07-22",
    feeStatus: "Pending"
  }
];

export const initialRooms = [
  {
    roomNo: "101",
    block: "A (Boys)",
    type: "Double",
    capacity: 2,
    occupied: 2,
    students: ["STU001", "STU005"],
    rent: 8500,
    status: "Full"
  },
  {
    roomNo: "102",
    block: "A (Boys)",
    type: "Single",
    capacity: 1,
    occupied: 0,
    students: [],
    rent: 12000,
    status: "Available"
  },
  {
    roomNo: "103",
    block: "A (Boys)",
    type: "Double",
    capacity: 2,
    occupied: 1,
    students: ["STU003"],
    rent: 8500,
    status: "Available"
  },
  {
    roomNo: "104",
    block: "A (Boys)",
    type: "Triple",
    capacity: 3,
    occupied: 0,
    students: [],
    rent: 6000,
    status: "Maintenance"
  },
  {
    roomNo: "105",
    block: "A (Boys)",
    type: "Single",
    capacity: 1,
    occupied: 0,
    students: [],
    rent: 12000,
    status: "Available"
  },
  {
    roomNo: "201",
    block: "B (Girls)",
    type: "Single",
    capacity: 1,
    occupied: 0,
    students: [],
    rent: 12000,
    status: "Available"
  },
  {
    roomNo: "202",
    block: "B (Girls)",
    type: "Double",
    capacity: 2,
    occupied: 2,
    students: ["STU002", "STU006"],
    rent: 8500,
    status: "Full"
  },
  {
    roomNo: "204",
    block: "B (Girls)",
    type: "Double",
    capacity: 2,
    occupied: 1,
    students: ["STU004"],
    rent: 8500,
    status: "Available"
  },
  {
    roomNo: "206",
    block: "B (Girls)",
    type: "Triple",
    capacity: 3,
    occupied: 1,
    students: ["STU008"],
    rent: 6000,
    status: "Available"
  }
];

export const initialComplaints = [
  {
    id: "CMP101",
    studentName: "Vikram Malhotra",
    studentRoom: "103",
    title: "AC thermostat issue",
    description: "The AC unit makes a loud buzzing sound and turns off after 10 minutes. It does not cool the room properly.",
    category: "Electrical",
    priority: "High",
    status: "Pending",
    createdAt: "2026-06-04",
    replies: []
  },
  {
    id: "CMP102",
    studentName: "Meera Nair",
    studentRoom: "206",
    title: "Leaking bathroom faucet",
    description: "The bathroom washbasin faucet is leaking constantly. It causes a pool of water on the floor, creating a slipping hazard.",
    category: "Plumbing",
    priority: "Medium",
    status: "In Progress",
    createdAt: "2026-06-03",
    replies: [
      { sender: "Admin", text: "Plumber has been assigned. Scheduled to visit tomorrow morning.", time: "2026-06-03 14:30" }
    ]
  },
  {
    id: "CMP103",
    studentName: "Aarav Sharma",
    studentRoom: "101",
    title: "WiFi intermittent connection",
    description: "Wifi keeps disconnecting every few minutes. Extremely hard to attend online lectures and exams.",
    category: "WiFi/Network",
    priority: "High",
    status: "Pending",
    createdAt: "2026-06-05",
    replies: []
  },
  {
    id: "CMP104",
    studentName: "Diya Patel",
    studentRoom: "202",
    title: "Broken wardrobe lock",
    description: "The lock on my wardrobe is broken, so I cannot lock my personal items. Please replace it.",
    category: "Other",
    priority: "Low",
    status: "Resolved",
    createdAt: "2026-05-28",
    replies: [
      { sender: "Admin", text: "Carpenter has fixed the lock on 2026-05-29.", time: "2026-05-29 11:15" }
    ]
  }
];

export const initialPayments = [
  {
    id: "TXN001",
    studentName: "Aarav Sharma",
    roomNo: "101",
    amount: 8500,
    status: "Paid",
    dueDate: "2026-06-05",
    paidDate: "2026-06-04",
    month: "June 2026"
  },
  {
    id: "TXN002",
    studentName: "Ananya Iyer",
    roomNo: "202",
    amount: 8500,
    status: "Paid",
    dueDate: "2026-06-05",
    paidDate: "2026-06-03",
    month: "June 2026"
  },
  {
    id: "TXN003",
    studentName: "Vikram Malhotra",
    roomNo: "103",
    amount: 8500,
    status: "Pending",
    dueDate: "2026-06-10",
    paidDate: null,
    month: "June 2026"
  },
  {
    id: "TXN004",
    studentName: "Riya Sen",
    roomNo: "204",
    amount: 8500,
    status: "Paid",
    dueDate: "2026-06-05",
    paidDate: "2026-06-05",
    month: "June 2026"
  },
  {
    id: "TXN005",
    studentName: "Kabir Verma",
    roomNo: "101",
    amount: 8500,
    status: "Overdue",
    dueDate: "2026-05-05",
    paidDate: null,
    month: "May 2026"
  },
  {
    id: "TXN006",
    studentName: "Diya Patel",
    roomNo: "202",
    amount: 8500,
    status: "Paid",
    dueDate: "2026-06-05",
    paidDate: "2026-06-02",
    month: "June 2026"
  },
  {
    id: "TXN007",
    studentName: "Meera Nair",
    roomNo: "206",
    amount: 6000,
    status: "Pending",
    dueDate: "2026-06-10",
    paidDate: null,
    month: "June 2026"
  }
];

export const initialAnnouncements = [
  {
    id: "ANN001",
    title: "Hostel Wi-Fi Upgrade Scheduled",
    content: "The hostel Wi-Fi network will undergo a major upgrade this Sunday (June 7th) from 9:00 AM to 3:00 PM. Expect intermittent internet issues during this period. We apologize for the inconvenience.",
    date: "2026-06-05",
    category: "Maintenance",
    important: true
  },
  {
    id: "ANN002",
    title: "Revised Mess Timings for Summer Term",
    content: "Please note the updated mess timings starting June 8th: Breakfast: 7:30 AM - 9:30 AM; Lunch: 12:30 PM - 2:30 PM; High Tea: 5:00 PM - 6:30 PM; Dinner: 7:30 PM - 9:30 PM.",
    date: "2026-06-04",
    category: "Mess",
    important: false
  },
  {
    id: "ANN003",
    title: "Annual Sports Meet Registrations Open",
    content: "Registrations are now open for the Hostel Inter-Block Sports Meet. Tournaments include Table Tennis, Badminton, Chess, and Carrom. Sign up at the Warden's Office before June 12th.",
    date: "2026-06-01",
    category: "Event",
    important: false
  }
];

export const initialSettings = {
  hostelName: "HostelHive Premium",
  wardenName: "Dr. Rajesh Kumar",
  contactEmail: "warden@hostelhive.com",
  contactPhone: "+91 99887 76655",
  allowGuestRegistration: true,
  curfewTime: "22:00",
  maintenanceMode: false
};
