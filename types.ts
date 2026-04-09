
export enum ServiceCategory {
  EDUCATION = 'Education (JAMB/WAEC)',
  NYSC = 'NYSC Services',
  BUSINESS = 'Business Registration',
  DOCUMENTS = 'Document Processing',
  OTHER = 'Other Services'
}

export interface Service {
  id: string;
  name: string;
  category: ServiceCategory;
  price: number;
  description: string;
  processingTime: string;
  icon: string;
  image: string; 
  features?: string[]; // Added for detailed service highlights
}

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: 'user' | 'admin';
  joinedAt: string;
  status: 'active' | 'suspended';
  avatar?: string;
}

export interface Document {
  id: string;
  name: string;
  type: string;
  uploadDate: string;
  status: 'Pending' | 'Verified' | 'Rejected';
  url: string;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}

export interface Order {
  id: string;
  userId: string;
  userName: string;
  serviceId: string;
  serviceName: string;
  status: 'Processing' | 'Completed' | 'Awaiting Documents';
  date: string;
  amount: number;
}
