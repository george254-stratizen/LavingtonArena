export interface PricingPackage {
  id: string;
  name: string;
  price: number;
  unit: string;
  description: string;
  includes: string[];
  type: 'casual' | 'corporate' | 'academy';
  popular?: boolean;
}

export interface Booking {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:MM
  duration: number; // hours
  packageName: string;
  totalCost: number;
  notes?: string;
  status: 'confirmed' | 'pending' | 'cancelled';
  createdAt: string;
}

export interface TimeSlot {
  time: string; // HH:MM
  label: string; // e.g. "06:00 AM"
  isNightRate: boolean;
  isBooked?: boolean;
}

export interface Amenity {
  id: string;
  title: string;
  description: string;
  icon: string;
}
