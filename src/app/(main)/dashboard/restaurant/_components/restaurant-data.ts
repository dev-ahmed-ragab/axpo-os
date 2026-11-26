export type TableZone = "Main Dining" | "Patio & Garden" | "Lounge & Bar";
export type TableStatus = "Available" | "Occupied" | "Reserved" | "Cleaning";

export interface RestaurantTable {
  id: string;
  number: number;
  zone: TableZone;
  capacity: number;
  status: TableStatus;
  currentOrderTotal?: number;
  seatedTime?: string;
  guestCount?: number;
  serverName?: string;
  reservationName?: string;
  reservationTime?: string;
}

export interface KdsItem {
  name: string;
  quantity: number;
  notes?: string;
  course: "Starter" | "Main" | "Dessert";
}

export interface KdsTicket {
  id: string;
  tableNumber: number;
  serverName: string;
  orderTime: string;
  status: "Cooking" | "Plating" | "Ready";
  priority: "Normal" | "Urgent";
  items: KdsItem[];
}

export const restaurantTables: RestaurantTable[] = [
  {
    id: "T-01",
    number: 1,
    zone: "Main Dining",
    capacity: 2,
    status: "Occupied",
    currentOrderTotal: 84.5,
    seatedTime: "34m ago",
    guestCount: 2,
    serverName: "Marco D.",
  },
  {
    id: "T-02",
    number: 2,
    zone: "Main Dining",
    capacity: 2,
    status: "Available",
  },
  {
    id: "T-03",
    number: 3,
    zone: "Main Dining",
    capacity: 4,
    status: "Occupied",
    currentOrderTotal: 178.0,
    seatedTime: "52m ago",
    guestCount: 4,
    serverName: "Sarah M.",
  },
  {
    id: "T-04",
    number: 4,
    zone: "Main Dining",
    capacity: 4,
    status: "Reserved",
    reservationName: "Dr. Bradley Vance",
    reservationTime: "8:30 PM",
  },
  {
    id: "T-05",
    number: 5,
    zone: "Main Dining",
    capacity: 6,
    status: "Occupied",
    currentOrderTotal: 342.0,
    seatedTime: "1h 10m ago",
    guestCount: 6,
    serverName: "Marco D.",
  },
  {
    id: "T-06",
    number: 6,
    zone: "Main Dining",
    capacity: 4,
    status: "Cleaning",
  },
  {
    id: "T-07",
    number: 7,
    zone: "Main Dining",
    capacity: 2,
    status: "Available",
  },
  {
    id: "T-08",
    number: 8,
    zone: "Main Dining",
    capacity: 8,
    status: "Reserved",
    reservationName: "Apex Global VIP Dinner",
    reservationTime: "9:00 PM",
  },
  {
    id: "T-09",
    number: 9,
    zone: "Patio & Garden",
    capacity: 4,
    status: "Occupied",
    currentOrderTotal: 126.5,
    seatedTime: "22m ago",
    guestCount: 3,
    serverName: "Elena R.",
  },
  {
    id: "T-10",
    number: 10,
    zone: "Patio & Garden",
    capacity: 4,
    status: "Available",
  },
  {
    id: "T-11",
    number: 11,
    zone: "Patio & Garden",
    capacity: 2,
    status: "Occupied",
    currentOrderTotal: 62.0,
    seatedTime: "40m ago",
    guestCount: 2,
    serverName: "Elena R.",
  },
  {
    id: "T-12",
    number: 12,
    zone: "Patio & Garden",
    capacity: 6,
    status: "Reserved",
    reservationName: "Montgomery Party",
    reservationTime: "8:45 PM",
  },
  {
    id: "T-13",
    number: 13,
    zone: "Lounge & Bar",
    capacity: 2,
    status: "Occupied",
    currentOrderTotal: 58.0,
    seatedTime: "18m ago",
    guestCount: 2,
    serverName: "Liam G.",
  },
  {
    id: "T-14",
    number: 14,
    zone: "Lounge & Bar",
    capacity: 2,
    status: "Occupied",
    currentOrderTotal: 74.0,
    seatedTime: "25m ago",
    guestCount: 2,
    serverName: "Liam G.",
  },
  {
    id: "T-15",
    number: 15,
    zone: "Lounge & Bar",
    capacity: 4,
    status: "Available",
  },
  {
    id: "T-16",
    number: 16,
    zone: "Lounge & Bar",
    capacity: 4,
    status: "Cleaning",
  },
];

export const initialKdsTickets: KdsTicket[] = [
  {
    id: "KDS-201",
    tableNumber: 3,
    serverName: "Sarah M.",
    orderTime: "6 min ago",
    status: "Cooking",
    priority: "Normal",
    items: [
      { name: "Crispy Calamari Fritti", quantity: 1, course: "Starter", notes: "Extra lemon aioli" },
      { name: "Prime Dry-Aged Ribeye (14oz)", quantity: 2, course: "Main", notes: "Medium rare, chimichurri" },
      { name: "Wild Mushroom Risotto", quantity: 1, course: "Main", notes: "No truffle oil" },
    ],
  },
  {
    id: "KDS-202",
    tableNumber: 5,
    serverName: "Marco D.",
    orderTime: "14 min ago",
    status: "Plating",
    priority: "Urgent",
    items: [
      { name: "Seared Chilean Sea Bass", quantity: 3, course: "Main", notes: "Skin extra crisp" },
      { name: "Handmade Tagliolini al Tartuffo", quantity: 2, course: "Main" },
      { name: "Warm Valrhona Chocolate Fondant", quantity: 2, course: "Dessert" },
    ],
  },
  {
    id: "KDS-203",
    tableNumber: 9,
    serverName: "Elena R.",
    orderTime: "4 min ago",
    status: "Cooking",
    priority: "Normal",
    items: [
      { name: "Heirloom Burrata Caprese", quantity: 2, course: "Starter" },
      { name: "Grilled Spanish Octopus", quantity: 1, course: "Starter" },
      { name: "Wood-Fired Margherita D.O.P.", quantity: 1, course: "Main" },
    ],
  },
];
