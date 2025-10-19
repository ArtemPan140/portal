// Mock data for the platform

export interface Unit {
  id: string;
  chassisNumber: string;
  model: string;
  year: number;
  status: 'active' | 'maintenance' | 'inactive';
  lastService: string;
  owner: string;
}

export interface Appointment {
  id: string;
  chassisNumber: string;
  date: string;
  time: string;
  type: string;
  branch: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  technician?: string;
}

export interface SparePart {
  id: string;
  name: string;
  partNumber: string;
  category: string;
  price: number;
  availability: {
    branch: string;
    quantity: number;
  }[];
  image?: string;
}

export interface AssistanceRequest {
  id: string;
  chassisNumber: string;
  location: string;
  issue: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'pending' | 'assigned' | 'in-progress' | 'completed';
  estimatedArrival?: string;
}

export interface Receipt {
  id: string;
  date: string;
  amount: number;
  description: string;
  status: 'paid' | 'pending' | 'overdue';
  downloadUrl?: string;
}

export interface Quote {
  id: string;
  date: string;
  items: { name: string; quantity: number; price: number }[];
  total: number;
  status: 'draft' | 'sent' | 'accepted' | 'rejected';
  validUntil: string;
}

export const mockUnits: Unit[] = [
  {
    id: '1',
    chassisNumber: 'VIN123456789ABCD',
    model: 'Toyota Corolla',
    year: 2022,
    status: 'active',
    lastService: '2024-01-15',
    owner: 'John Smith',
  },
  {
    id: '2',
    chassisNumber: 'VIN987654321EFGH',
    model: 'Honda Civic',
    year: 2023,
    status: 'maintenance',
    lastService: '2024-02-20',
    owner: 'Jane Doe',
  },
  {
    id: '3',
    chassisNumber: 'VIN456789123IJKL',
    model: 'Ford F-150',
    year: 2021,
    status: 'active',
    lastService: '2023-12-10',
    owner: 'Mike Johnson',
  },
];

export const mockAppointments: Appointment[] = [
  {
    id: '1',
    chassisNumber: 'VIN123456789ABCD',
    date: '2025-10-25',
    time: '10:00',
    type: 'Regular Maintenance',
    branch: 'Main Branch',
    status: 'confirmed',
    technician: 'Robert Martinez',
  },
  {
    id: '2',
    chassisNumber: 'VIN987654321EFGH',
    date: '2025-10-20',
    time: '14:30',
    type: 'Brake Inspection',
    branch: 'North Branch',
    status: 'pending',
  },
  {
    id: '3',
    chassisNumber: 'VIN456789123IJKL',
    date: '2025-10-18',
    time: '09:00',
    type: 'Oil Change',
    branch: 'South Branch',
    status: 'completed',
    technician: 'Sarah Wilson',
  },
];

export const mockSpareParts: SparePart[] = [
  {
    id: '1',
    name: 'Brake Pads',
    partNumber: 'BP-2024-001',
    category: 'Brakes',
    price: 89.99,
    availability: [
      { branch: 'Main Branch', quantity: 15 },
      { branch: 'North Branch', quantity: 8 },
      { branch: 'South Branch', quantity: 22 },
    ],
  },
  {
    id: '2',
    name: 'Oil Filter',
    partNumber: 'OF-2024-045',
    category: 'Engine',
    price: 12.99,
    availability: [
      { branch: 'Main Branch', quantity: 45 },
      { branch: 'North Branch', quantity: 32 },
      { branch: 'South Branch', quantity: 28 },
    ],
  },
  {
    id: '3',
    name: 'Air Filter',
    partNumber: 'AF-2024-032',
    category: 'Engine',
    price: 19.99,
    availability: [
      { branch: 'Main Branch', quantity: 18 },
      { branch: 'North Branch', quantity: 0 },
      { branch: 'South Branch', quantity: 12 },
    ],
  },
  {
    id: '4',
    name: 'Spark Plugs (Set of 4)',
    partNumber: 'SP-2024-089',
    category: 'Ignition',
    price: 34.99,
    availability: [
      { branch: 'Main Branch', quantity: 25 },
      { branch: 'North Branch', quantity: 15 },
      { branch: 'South Branch', quantity: 20 },
    ],
  },
];

export const mockAssistanceRequests: AssistanceRequest[] = [
  {
    id: '1',
    chassisNumber: 'VIN123456789ABCD',
    location: '123 Main St, Downtown',
    issue: 'Engine overheating',
    priority: 'high',
    status: 'assigned',
    estimatedArrival: '30 minutes',
  },
  {
    id: '2',
    chassisNumber: 'VIN987654321EFGH',
    location: '456 Oak Ave, Suburbs',
    issue: 'Flat tire',
    priority: 'medium',
    status: 'in-progress',
    estimatedArrival: '15 minutes',
  },
];

export const mockReceipts: Receipt[] = [
  {
    id: '1',
    date: '2024-01-15',
    amount: 450.0,
    description: 'Regular Maintenance Service',
    status: 'paid',
  },
  {
    id: '2',
    date: '2024-02-20',
    amount: 890.0,
    description: 'Brake System Repair',
    status: 'paid',
  },
  {
    id: '3',
    date: '2025-10-10',
    amount: 125.0,
    description: 'Oil Change Service',
    status: 'pending',
  },
];

export const mockQuotes: Quote[] = [
  {
    id: '1',
    date: '2025-10-15',
    items: [
      { name: 'Brake Pads', quantity: 1, price: 89.99 },
      { name: 'Brake Discs', quantity: 2, price: 120.0 },
      { name: 'Labor', quantity: 1, price: 150.0 },
    ],
    total: 479.99,
    status: 'sent',
    validUntil: '2025-10-30',
  },
  {
    id: '2',
    date: '2025-10-12',
    items: [
      { name: 'Timing Belt', quantity: 1, price: 180.0 },
      { name: 'Water Pump', quantity: 1, price: 95.0 },
      { name: 'Labor', quantity: 1, price: 300.0 },
    ],
    total: 575.0,
    status: 'accepted',
    validUntil: '2025-10-27',
  },
];
