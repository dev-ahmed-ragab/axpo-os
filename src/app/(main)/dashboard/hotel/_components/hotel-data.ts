export type RoomType = "Standard" | "Deluxe" | "Executive Suite" | "Presidential Penthouse";
export type HotelFloor = "Floor 1" | "Floor 2" | "Floor 3" | "Floor 4";
export type RoomStatus = "Available" | "Occupied" | "Reserved" | "Cleaning" | "Maintenance";

export interface HotelRoom {
  id: string;
  roomNumber: string;
  floor: HotelFloor;
  type: RoomType;
  nightlyRate: number;
  status: RoomStatus;
  guestName?: string;
  checkInDate?: string;
  checkOutDate?: string;
  vip?: boolean;
  notes?: string;
}

export type HousekeepingPriority = "Normal" | "High" | "Urgent";
export type HousekeepingTaskStatus = "Pending" | "In Progress" | "Inspection";

export interface HousekeepingTask {
  id: string;
  roomNumber: string;
  floor: HotelFloor;
  roomType: RoomType;
  taskType: "Turnover" | "Deep Clean" | "Inspection" | "HVAC / Plumbing";
  assignee: string;
  priority: HousekeepingPriority;
  status: HousekeepingTaskStatus;
  reportedTime: string;
  notes?: string;
}

export const hotelRooms: HotelRoom[] = [
  {
    id: "RM-101",
    roomNumber: "101",
    floor: "Floor 1",
    type: "Standard",
    nightlyRate: 165,
    status: "Occupied",
    guestName: "Marcus Sterling",
    checkInDate: "2026-11-25",
    checkOutDate: "2026-11-28",
  },
  {
    id: "RM-102",
    roomNumber: "102",
    floor: "Floor 1",
    type: "Standard",
    nightlyRate: 165,
    status: "Available",
  },
  {
    id: "RM-103",
    roomNumber: "103",
    floor: "Floor 1",
    type: "Deluxe",
    nightlyRate: 215,
    status: "Cleaning",
    notes: "Express checkout completed at 10:15 AM",
  },
  {
    id: "RM-104",
    roomNumber: "104",
    floor: "Floor 1",
    type: "Deluxe",
    nightlyRate: 215,
    status: "Occupied",
    guestName: "Claire & Thomas Bennett",
    checkInDate: "2026-11-26",
    checkOutDate: "2026-11-29",
  },
  {
    id: "RM-201",
    roomNumber: "201",
    floor: "Floor 2",
    type: "Standard",
    nightlyRate: 175,
    status: "Occupied",
    guestName: "Kenji Takahashi",
    checkInDate: "2026-11-26",
    checkOutDate: "2026-11-28",
  },
  {
    id: "RM-202",
    roomNumber: "202",
    floor: "Floor 2",
    type: "Deluxe",
    nightlyRate: 225,
    status: "Reserved",
    guestName: "Dr. Evelyn Harper",
    checkInDate: "2026-11-27",
    checkOutDate: "2026-11-30",
    vip: true,
    notes: "Early check-in requested for 1:30 PM",
  },
  {
    id: "RM-203",
    roomNumber: "203",
    floor: "Floor 2",
    type: "Deluxe",
    nightlyRate: 225,
    status: "Occupied",
    guestName: "Sofia Alvarez",
    checkInDate: "2026-11-25",
    checkOutDate: "2026-11-28",
  },
  {
    id: "RM-204",
    roomNumber: "204",
    floor: "Floor 2",
    type: "Executive Suite",
    nightlyRate: 340,
    status: "Maintenance",
    notes: "Smart thermostat calibration in progress",
  },
  {
    id: "RM-301",
    roomNumber: "301",
    floor: "Floor 3",
    type: "Deluxe",
    nightlyRate: 235,
    status: "Occupied",
    guestName: "David & Rachel Kim",
    checkInDate: "2026-11-26",
    checkOutDate: "2026-11-29",
  },
  {
    id: "RM-302",
    roomNumber: "302",
    floor: "Floor 3",
    type: "Executive Suite",
    nightlyRate: 360,
    status: "Occupied",
    guestName: "Henrik Lindqvist",
    checkInDate: "2026-11-24",
    checkOutDate: "2026-11-28",
    vip: true,
  },
  {
    id: "RM-303",
    roomNumber: "303",
    floor: "Floor 3",
    type: "Executive Suite",
    nightlyRate: 360,
    status: "Reserved",
    guestName: "Nadia Al-Mansoor",
    checkInDate: "2026-11-27",
    checkOutDate: "2026-12-01",
    vip: true,
    notes: "Airport chauffeur arrival at 4:00 PM",
  },
  {
    id: "RM-304",
    roomNumber: "304",
    floor: "Floor 3",
    type: "Standard",
    nightlyRate: 185,
    status: "Available",
  },
  {
    id: "RM-401",
    roomNumber: "401",
    floor: "Floor 4",
    type: "Executive Suite",
    nightlyRate: 385,
    status: "Occupied",
    guestName: "Victoria Kensington",
    checkInDate: "2026-11-26",
    checkOutDate: "2026-11-30",
    vip: true,
  },
  {
    id: "RM-402",
    roomNumber: "402",
    floor: "Floor 4",
    type: "Executive Suite",
    nightlyRate: 385,
    status: "Occupied",
    guestName: "Lucas Moreau",
    checkInDate: "2026-11-25",
    checkOutDate: "2026-11-28",
  },
  {
    id: "RM-403",
    roomNumber: "403",
    floor: "Floor 4",
    type: "Presidential Penthouse",
    nightlyRate: 780,
    status: "Occupied",
    guestName: "Alexander & Maya Vance",
    checkInDate: "2026-11-25",
    checkOutDate: "2026-11-29",
    vip: true,
    notes: "Private butler service & welcome champagne",
  },
  {
    id: "RM-404",
    roomNumber: "404",
    floor: "Floor 4",
    type: "Presidential Penthouse",
    nightlyRate: 780,
    status: "Occupied",
    guestName: "Julian Mercer",
    checkInDate: "2026-11-26",
    checkOutDate: "2026-11-28",
    vip: true,
  },
];

export const initialHousekeepingTasks: HousekeepingTask[] = [
  {
    id: "HK-301",
    roomNumber: "103",
    floor: "Floor 1",
    roomType: "Deluxe",
    taskType: "Turnover",
    assignee: "Maria S.",
    priority: "Urgent",
    status: "In Progress",
    reportedTime: "18m ago",
    notes: "Incoming VIP reservation at 1:30 PM",
  },
  {
    id: "HK-302",
    roomNumber: "204",
    floor: "Floor 2",
    roomType: "Executive Suite",
    taskType: "HVAC / Plumbing",
    assignee: "Carlos R.",
    priority: "High",
    status: "In Progress",
    reportedTime: "42m ago",
    notes: "Smart thermostat sensor replacement",
  },
  {
    id: "HK-303",
    roomNumber: "202",
    floor: "Floor 2",
    roomType: "Deluxe",
    taskType: "Inspection",
    assignee: "Elena P.",
    priority: "High",
    status: "Inspection",
    reportedTime: "12m ago",
    notes: "Final supervisor sign-off before check-in",
  },
  {
    id: "HK-304",
    roomNumber: "303",
    floor: "Floor 3",
    roomType: "Executive Suite",
    taskType: "Deep Clean",
    assignee: "Hannah T.",
    priority: "Normal",
    status: "Pending",
    reportedTime: "55m ago",
    notes: "Fresh floral arrangement & turndown prep",
  },
];
