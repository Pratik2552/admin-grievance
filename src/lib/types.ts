export type ComplaintStatus = 'Pending' | 'In Progress' | 'Resolved';
export type ComplaintCategory = 'Garbage' | 'Road' | 'Water' | 'Sanitation' | 'Other';
export type ComplaintSeverity = 'Low' | 'Medium' | 'High';
export type Department = 'Sanitation' | 'Roads' | 'Water' | 'Unassigned';

export type Complaint = {
  id: string;
  title: string;
  description: string;
  category: ComplaintCategory;
  location: string; // Ward/Area
  severity: ComplaintSeverity;
  status: ComplaintStatus;
  assignedTo: Department;
  reportedAt: Date;
  resolvedAt?: Date;
  slaDays: number; // SLA in days
};


export type UserRole = 'Super Admin' | 'Department Admin';

export type User = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department?: Department;
};
