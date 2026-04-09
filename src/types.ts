export type View = 'queue' | 'fidelity' | 'history' | 'profile' | 'staff-queue' | 'staff-stats' | 'entry' | 'dashboard' | 'customers' | 'share' | 'checkin' | 'staff-monitoring' | 'staff-management' | 'settings' | 'staff-registration' | 'staff-setup';
export type VehicleType = 'car' | 'moto';
export type ServiceType = 'simple' | 'complete' | 'premium';
export type UserRole = 'customer' | 'staff' | 'admin';

export interface Service {
  id: string;
  name: string;
  price: string;
  time: string;
  points: string;
  icon?: string; // Icon name from lucide-react
  description?: string;
}

export interface StaffMember {
  id: string;
  name: string;
  photo: string;
  status: 'online' | 'offline' | 'break';
  currentServiceId?: string;
  completedToday: number;
  rating: number;
  startTime: string;
  role: 'detailer' | 'washer' | 'manager';
  cpf?: string;
  rg?: string;
  pis?: string;
  phone?: string;
  email?: string;
  address?: string;
  birthDate?: string;
  hireDate?: string;
  salary?: number;
  commission?: number;
  bankDetails?: {
    bank: string;
    agency: string;
    account: string;
    type: 'corrente' | 'poupanca';
  };
  emergencyContact?: {
    name: string;
    phone: string;
  };
  authorized?: boolean;
}

export interface QueueItem {
  id: string;
  customerName: string;
  plate: string;
  vehicle: VehicleType;
  service: string;
  status: 'waiting' | 'washing' | 'finishing' | 'completed';
  timeInQueue: string;
  box?: string;
  startTime?: number;
  assignedStaffId?: string;
}

export interface Customer {
  id: string | number;
  name: string;
  phone: string;
  email?: string;
  plate: string;
  vehicle: string;
  points: number;
  visitCount?: number;
  lastVisit?: string;
  vehicles?: {
    plate: string;
    model: string;
    type: VehicleType;
  }[];
}
