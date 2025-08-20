export type Role = 'USER' | 'LAWYER' | 'ADMIN';
export type CaseStatus = 'OPEN' | 'IN_PROGRESS' | 'CLOSED' | 'CANCELLED';
export type Priority = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
export type NotificationType = 
  | 'CASE_CREATED' 
  | 'CASE_INTEREST' 
  | 'CASE_ACCEPTED' 
  | 'CASE_CLOSED' 
  | 'MESSAGE_RECEIVED' 
  | 'PAYMENT_DUE' 
  | 'SUBSCRIPTION_EXPIRED';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  phone?: string;
  city?: string;
  state?: string;
  oab?: string;
  oabValidated?: boolean;
  specialties?: string[];
  createdAt: string;
}

export interface Case {
  id: string;
  title: string;
  description: string;
  category: string;
  location: string;
  city?: string;
  state?: string;
  priority: Priority;
  status: CaseStatus;
  userId: string;
  lawyerId?: string;
  createdAt: string;
  updatedAt: string;
  user?: User;
  lawyer?: User;
  documents?: Document[];
  messages?: Message[];
}

export interface Document {
  id: string;
  filename: string;
  originalName: string;
  fileUrl: string;
  fileType: string;
  fileSize: number;
  userId: string;
  caseId?: string;
  uploadedAt: string;
  user?: User;
  case?: Case;
}

export interface Message {
  id: string;
  content: string;
  senderId: string;
  receiverId: string;
  caseId: string;
  readAt?: string;
  createdAt: string;
  sender?: User;
  receiver?: User;
  case?: Case;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: NotificationType;
  userId: string;
  caseId?: string;
  read: boolean;
  createdAt: string;
  case?: Case;
}

export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
  message: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  role: Role;
  phone?: string;
  city?: string;
  state?: string;
  oab?: string;
  specialties?: string[];
}

export interface CreateCaseData {
  title: string;
  description: string;
  category: string;
  location: string;
  city?: string;
  state?: string;
  priority: Priority;
}

export interface ApiResponse<T> {
  data?: T;
  message?: string;
  error?: string;
  errors?: any[];
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
} 