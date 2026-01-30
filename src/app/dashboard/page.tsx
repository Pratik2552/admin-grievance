'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import type { Complaint, AdminRole } from '@/lib/types';
import { StatCard } from '@/components/dashboard/stat-card';
import { ComplaintTable } from '@/components/dashboard/complaint-table';
import { ResponseModal } from '@/components/dashboard/response-modal';
import { adminApi } from '@/lib/api';
import { 
  Boxes, 
  CheckCircle, 
  Clock,
  AlertTriangle,
  TrendingUp,
  LogOut,
  AlertCircle,
} from 'lucide-react';
import { isToday, isThisWeek, isAfter, addDays } from 'date-fns';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';

const DEPARTMENT_MAPPING: Record<AdminRole, string[]> = {
  'admin_road': ['Road', 'Roads'],
  'admin_water': ['Water'],
  'admin_garbage': ['Garbage', 'Sanitation'],
};

export default function DashboardPage() {
  const router = useRouter();
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [adminRole, setAdminRole] = useState<AdminRole | null>(null);
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);
  const [responseModalOpen, setResponseModalOpen] = useState(false);
  const [adminName, setAdminName] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Get admin info from localStorage
    const adminUser = localStorage.getItem('adminUser');
    if (!adminUser) {
      router.push('/login');
      return;
    }

    const admin = JSON.parse(adminUser);
    setAdminRole(admin.role);
    setAdminName(admin.name);
    
    // Use the real token from login
    const token = admin.token;
    setAdminToken(token);

    // Fetch complaints from backend
    const fetchComplaints = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Fetch from backend API with real token
        const data = await adminApi.getDepartmentComplaints(token);
        
        // Convert API data to Complaint type - backend returns raw reports
        const fetchedComplaints = (Array.isArray(data) ? data : data.reports || data.data || []).map((report: any) => {
          // Calculate priority based on AI depth/severity
          let priority: 'Low' | 'Medium' | 'High' | 'Critical' = 'Medium';
          const depth = report.aiAnalysis?.depth || 0;
          const severity = report.aiAnalysis?.severity || 'Medium';
          
          if (depth >= 8 || severity === 'High') {
            priority = 'Critical';
          } else if (depth >= 5 || severity === 'Medium') {
            priority = 'High';
          } else {
            priority = 'Low';
          }

          return {
            id: report._id || report.id,
            _id: report._id,
            title: report.userSelectedCategory || 'Civic Issue',
            description: report.userDescription || '',
            userDescription: report.userDescription,
            userSelectedCategory: report.userSelectedCategory,
            category: report.userSelectedCategory,
            location: report.location || { lat: 0, lng: 0 },
            severity: report.aiAnalysis?.severity || 'Medium',
            status: report.status || 'Pending',
            aiAnalysis: report.aiAnalysis || { category: '', severity: '', issueType: '', depth: 0 },
            reportedAt: report.createdAt,
            createdAt: new Date(report.createdAt),
            resolvedAt: report.resolvedAt ? new Date(report.resolvedAt) : undefined,
            slaDays: 5,
            adminActions: report.adminActions,
            adminDuration: report.adminDuration,
            adminDescription: report.adminDescription,
            respondedAt: report.respondedAt ? new Date(report.respondedAt) : undefined,
            priority: priority,
          } as Complaint;
        });
        
        setComplaints(fetchedComplaints);
      } catch (err) {
        console.error('Failed to fetch complaints:', err);
        setError('Failed to load complaints. Please try again.');
        // Fallback to empty array
        setComplaints([]);
      } finally {
        setLoading(false);
      }
    };

    fetchComplaints();
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('adminUser');
    router.push('/login');
  };

  const handleRespond = (complaint: Complaint) => {
    setSelectedComplaint(complaint);
    setResponseModalOpen(true);
  };

  const handleResponseSubmit = async (data: { duration: string; actions: string; description: string }) => {
    if (selectedComplaint && adminToken) {
      try {
        // Submit response to backend
        await adminApi.submitResponse(selectedComplaint.id, data, adminToken);
        
        // Update local state
        setComplaints(prev => 
          prev.map(c => 
            c.id === selectedComplaint.id 
              ? {
                  ...c,
                  adminActions: data.actions,
                  adminDuration: data.duration,
                  adminDescription: data.description,
                  respondedAt: new Date(),
                  status: 'In Progress',
                }
              : c
          )
        );
      } catch (error) {
        console.error('Failed to submit response:', error);
        alert('Failed to submit response. Please try again.');
      }
    }
  };

  if (!adminRole) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  if (error) {
    return (
      <div className="container mx-auto space-y-6 py-6">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      </div>
    );
  }

  const totalComplaints = complaints.length;
  const todayComplaints = complaints.filter(c => isToday(new Date(c.reportedAt))).length;
  const thisWeekComplaints = complaints.filter(c => isThisWeek(new Date(c.reportedAt))).length;
  
  const pending = complaints.filter(c => c.status === 'Pending').length;
  const inProgress = complaints.filter(c => c.status === 'In Progress').length;
  const resolved = complaints.filter(c => c.status === 'Resolved').length;
  const overdue = complaints.filter(c => c.status !== 'Resolved' && isAfter(new Date(), addDays(new Date(c.reportedAt), c.slaDays))).length;

  return (
    <div className="container mx-auto space-y-6 pb-6">
      {/* Header with logout */}
      <div className="flex items-center justify-between pt-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-sm text-slate-600 mt-1">Welcome, {adminName}</p>
        </div>
        <Button 
          variant="outline" 
          size="sm"
          onClick={handleLogout}
          className="gap-2"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </Button>
      </div>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        <StatCard
          title="Total Complaints"
          value={totalComplaints}
          icon={Boxes}
          description={`${todayComplaints} today / ${thisWeekComplaints} this week`}
        />
        <StatCard
          title="Pending"
          value={pending}
          icon={Clock}
          description="Awaiting assignment"
        />
        <StatCard
          title="In Progress"
          value={inProgress}
          icon={TrendingUp}
          description="Currently being worked on"
        />
        <StatCard
          title="Resolved"
          value={resolved}
          icon={CheckCircle}
          description="Successfully addressed"
        />
         <StatCard
          title="Overdue"
          value={overdue}
          icon={AlertTriangle}
          description="Missed SLA"
        />
      </div>

      <Card>
        <CardHeader>
            <CardTitle>Your Department's Complaints</CardTitle>
        </CardHeader>
        <CardContent>
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <div className="text-center space-y-4">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
                  <p className="text-slate-600">Loading complaints...</p>
                </div>
              </div>
            ) : complaints.length === 0 ? (
              <div className="text-center py-8 text-slate-500">
                <p>No complaints assigned to your department yet.</p>
              </div>
            ) : (
              <ComplaintTable 
                complaints={complaints} 
                onRespond={handleRespond}
                adminToken={adminToken || undefined}
              />
            )}
        </CardContent>
      </Card>

      <ResponseModal 
        complaint={selectedComplaint}
        open={responseModalOpen}
        onOpenChange={setResponseModalOpen}
        onSubmit={handleResponseSubmit}
      />
    </div>
  );
}
