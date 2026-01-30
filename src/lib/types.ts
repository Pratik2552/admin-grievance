export type ComplaintStatus = 'Pending' | 'In Progress' | 'Resolved' | 'Duplicate';
export type ComplaintCategory = 'Water' | 'Roads' | 'Sanitation' | 'Other';
export type ComplaintSeverity = 'Low' | 'Medium' | 'High';
export type Department = 'Sanitation' | 'Roads' | 'Water' | 'Unassigned';
export type AdminRole = 'admin_road' | 'admin_water' | 'admin_garbage';
export type Priority = 'Low' | 'Medium' | 'High' | 'Critical';

export type AIAnalysis = {
  category: string;
  severity: string;
  issueType: string;
  depth: number;
  confidence?: number;
};

export type Complaint = {
  id: string;
  _id?: string;
  title?: string;
  description?: string;
  userDescription?: string;
  userSelectedCategory: ComplaintCategory;
  imageUrl?: string;
  location?: {
    lat: number;
    lng: number;
  };
  severity?: ComplaintSeverity;
  status: ComplaintStatus;
  aiAnalysis: AIAnalysis;
  reportedAt?: Date;
  createdAt: Date;
  resolvedAt?: Date;
  slaDays?: number;
  // Admin response fields
  adminActions?: string;
  adminDuration?: string;
  adminDescription?: string;
  respondedAt?: Date;
  priority?: Priority;
  resolutionDeadline?: Date;
};


export type UserRole = 'Super Admin' | 'Department Admin';

export type User = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department?: Department;
};

export type AdminUser = {
  id: string;
  email: string;
  role: AdminRole;
  name: string;
};
