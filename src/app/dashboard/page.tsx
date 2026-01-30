'use client';

import { useState } from 'react';
import { initialComplaints } from '@/lib/data';
import type { Complaint } from '@/lib/types';
import { StatCard } from '@/components/dashboard/stat-card';
import { ComplaintTable } from '@/components/dashboard/complaint-table';
import { 
  Boxes, 
  CheckCircle, 
  Clock,
  AlertTriangle,
  TrendingUp,
} from 'lucide-react';
import { isToday, isThisWeek, isAfter, addDays } from 'date-fns';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function DashboardPage() {
  const [complaints, setComplaints] = useState<Complaint[]>(initialComplaints);

  const totalComplaints = complaints.length;
  const todayComplaints = complaints.filter(c => isToday(new Date(c.reportedAt))).length;
  const thisWeekComplaints = complaints.filter(c => isThisWeek(new Date(c.reportedAt))).length;
  
  const pending = complaints.filter(c => c.status === 'Pending').length;
  const inProgress = complaints.filter(c => c.status === 'In Progress').length;
  const resolved = complaints.filter(c => c.status === 'Resolved').length;
  const overdue = complaints.filter(c => c.status !== 'Resolved' && isAfter(new Date(), addDays(new Date(c.reportedAt), c.slaDays))).length;

  return (
    <div className="container mx-auto space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
      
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
            <CardTitle>Complaint Management</CardTitle>
        </CardHeader>
        <CardContent>
            <ComplaintTable complaints={complaints} />
        </CardContent>
      </Card>
    </div>
  );
}
