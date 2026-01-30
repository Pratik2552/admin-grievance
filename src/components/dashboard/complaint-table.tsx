'use client';

import { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, Image as ImageIcon } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  DropdownMenuSeparator
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Complaint } from "@/lib/types";
import { formatDistanceToNow } from 'date-fns';
import { cn } from '@/lib/utils';
import { 
  ChangePriorityModal, 
  UpdateStatusModal, 
  AddNoteModal, 
  ResolveConfirmModal, 
  RejectConfirmModal,
  SetTimelineModal
} from './action-modals';
import { adminApi } from '@/lib/api';

type ComplaintTableProps = {
  complaints: Complaint[];
  onRespond: (complaint: Complaint) => void;
  onUpdate?: (complaint: Complaint) => void;
  adminToken?: string;
};

export function ComplaintTable({ complaints, onRespond, onUpdate, adminToken }: ComplaintTableProps) {
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);
  const [modals, setModals] = useState({
    priority: false,
    status: false,
    note: false,
    resolve: false,
    reject: false,
    timeline: false,
    imageModal: false,
  });
  const [complaintsState, setComplaintsState] = useState<Complaint[]>(complaints);

  const getSeverityBadgeVariant = (severity: Complaint['severity']) => {
    switch (severity) {
      case 'High':
        return 'destructive';
      case 'Medium':
        return 'default';
      case 'Low':
        return 'secondary';
      default:
        return 'outline';
    }
  }

  const getPriorityColor = (priority?: string) => {
    switch (priority) {
      case 'Critical':
        return 'bg-red-100 text-red-900 border-red-300';
      case 'High':
        return 'bg-orange-100 text-orange-900 border-orange-300';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-900 border-yellow-300';
      case 'Low':
        return 'bg-green-100 text-green-900 border-green-300';
      default:
        return 'bg-gray-100 text-gray-900 border-gray-300';
    }
  }

  // Handle modal actions
  const handlePriorityChange = async (priority: string) => {
    if (selectedComplaint && adminToken) {
      try {
        await adminApi.updatePriority(selectedComplaint.id, priority, adminToken);
        const updated = { ...selectedComplaint, priority };
        setComplaintsState(prev => prev.map(c => c.id === selectedComplaint.id ? updated : c));
        onUpdate?.(updated);
      } catch (error) {
        console.error('Error updating priority:', error);
        alert('Failed to update priority');
      }
    }
  };

  const handleStatusChange = async (status: string) => {
    if (selectedComplaint && adminToken) {
      try {
        await adminApi.updateStatus(selectedComplaint.id, status, adminToken);
        const updated = { ...selectedComplaint, status: status as any };
        setComplaintsState(prev => prev.map(c => c.id === selectedComplaint.id ? updated : c));
        onUpdate?.(updated);
      } catch (error) {
        console.error('Error updating status:', error);
        alert('Failed to update status');
      }
    }
  };

  const handleAddNote = (note: string) => {
    if (selectedComplaint) {
      console.log(`Note added to complaint ${selectedComplaint.id}: ${note}`);
      // You can store notes in the backend if needed
    }
  };

  const handleResolve = async () => {
    if (selectedComplaint && adminToken) {
      try {
        await adminApi.updateStatus(selectedComplaint.id, 'Resolved', adminToken);
        const updated = { ...selectedComplaint, status: 'Resolved' as any };
        setComplaintsState(prev => prev.map(c => c.id === selectedComplaint.id ? updated : c));
        onUpdate?.(updated);
      } catch (error) {
        console.error('Error resolving complaint:', error);
        alert('Failed to resolve complaint');
      }
    }
  };

  const handleReject = async (reason: string) => {
    if (selectedComplaint && adminToken) {
      try {
        await adminApi.updateStatus(selectedComplaint.id, 'Duplicate', adminToken);
        const updated = { ...selectedComplaint, status: 'Duplicate' as any };
        setComplaintsState(prev => prev.map(c => c.id === selectedComplaint.id ? updated : c));
        onUpdate?.(updated);
        console.log(`Complaint ${selectedComplaint.id} rejected with reason: ${reason}`);
      } catch (error) {
        console.error('Error rejecting complaint:', error);
        alert('Failed to reject complaint');
      }
    }
  };

  const handleSetTimeline = async (days: number) => {
    if (selectedComplaint && adminToken) {
      try {
        const deadline = new Date();
        deadline.setDate(deadline.getDate() + days);
        await adminApi.updateTimeline(selectedComplaint.id, deadline, adminToken);
        const updated = { ...selectedComplaint, resolutionDeadline: deadline };
        setComplaintsState(prev => prev.map(c => c.id === selectedComplaint.id ? updated : c));
        onUpdate?.(updated);
      } catch (error) {
        console.error('Error setting timeline:', error);
        alert('Failed to set timeline');
      }
    }
  };

  const getStatusBadgeClass = (status: Complaint['status']) => {
    switch (status) {
      case 'Pending':
        return 'bg-status-pending text-status-pending-foreground hover:bg-status-pending/80 border-transparent';
      case 'In Progress':
        return 'bg-status-inprogress text-status-inprogress-foreground hover:bg-status-inprogress/80 border-transparent';
      case 'Resolved':
        return 'bg-status-resolved text-status-resolved-foreground hover:bg-status-resolved/80 border-transparent';
      default:
        return 'bg-secondary text-secondary-foreground border-transparent';
    }
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Complaint ID</TableHead>
          <TableHead>Image</TableHead>
          <TableHead>Category</TableHead>
          <TableHead>Description</TableHead>
          <TableHead>Priority</TableHead>
          <TableHead>Severity</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Timeline</TableHead>
          <TableHead>Reported</TableHead>
          <TableHead>
            <span className="sr-only">Actions</span>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {complaintsState.map((complaint) => (
          <TableRow key={complaint.id}>
            <TableCell className="font-medium text-xs">{complaint.id?.slice(-8)}</TableCell>
            <TableCell>
              {complaint.imageUrl ? (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setSelectedComplaint(complaint);
                    setModals({ ...modals, imageModal: true });
                  }}
                  className="gap-2"
                >
                  <ImageIcon className="w-4 h-4" />
                  View
                </Button>
              ) : (
                <span className="text-gray-400 text-xs">No image</span>
              )}
            </TableCell>
            <TableCell className="font-semibold">{complaint.userSelectedCategory || complaint.category}</TableCell>
            <TableCell className="text-sm truncate max-w-xs">{complaint.userDescription || complaint.description || 'No description'}</TableCell>
            <TableCell>
              <div className={`px-3 py-1 rounded-full text-xs font-bold border ${getPriorityColor(complaint.priority)}`}>
                {complaint.priority || 'Medium'}
              </div>
            </TableCell>
            <TableCell>
              <Badge variant={getSeverityBadgeVariant(complaint.severity)}>
                {complaint.severity || complaint.aiAnalysis?.severity}
              </Badge>
            </TableCell>
            <TableCell>
              <Badge className={cn(getStatusBadgeClass(complaint.status))}>
                {complaint.status}
              </Badge>
            </TableCell>
            <TableCell className="text-xs">
              {complaint.resolutionDeadline ? (
                <span className="text-yellow-700 font-semibold">
                  {new Date(complaint.resolutionDeadline).toLocaleDateString('en-IN')}
                </span>
              ) : (
                <span className="text-gray-400">Not set</span>
              )}
            </TableCell>
            <TableCell>{formatDistanceToNow(new Date(complaint.createdAt), { addSuffix: true })}</TableCell>
            <TableCell>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button aria-haspopup="true" size="icon" variant="ghost">
                    <MoreHorizontal className="h-4 w-4" />
                    <span className="sr-only">Toggle menu</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>Actions</DropdownMenuLabel>
                  <DropdownMenuItem onClick={() => onRespond(complaint)}>
                    📤 Send Response
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => {
                    setSelectedComplaint(complaint);
                    setModals({ ...modals, priority: true });
                  }}>
                    🎯 Change Priority
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => {
                    setSelectedComplaint(complaint);
                    setModals({ ...modals, status: true });
                  }}>
                    📊 Update Status
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => {
                    setSelectedComplaint(complaint);
                    setModals({ ...modals, note: true });
                  }}>
                    📝 Add Internal Note
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => {
                    setSelectedComplaint(complaint);
                    setModals({ ...modals, timeline: true });
                  }}>
                    ⏰ Set Resolution Timeline
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => {
                    setSelectedComplaint(complaint);
                    setModals({ ...modals, resolve: true });
                  }} className="text-green-600">
                    ✅ Mark as Resolved
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => {
                    setSelectedComplaint(complaint);
                    setModals({ ...modals, reject: true });
                  }} className="text-destructive focus:text-destructive">
                    ❌ Mark as Rejected
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>

      {/* Action Modals */}
      <ChangePriorityModal 
        complaint={selectedComplaint}
        open={modals.priority}
        onOpenChange={(open) => setModals({ ...modals, priority: open })}
        onUpdate={handlePriorityChange}
      />
      <UpdateStatusModal 
        complaint={selectedComplaint}
        open={modals.status}
        onOpenChange={(open) => setModals({ ...modals, status: open })}
        onUpdate={handleStatusChange}
      />
      <AddNoteModal 
        complaint={selectedComplaint}
        open={modals.note}
        onOpenChange={(open) => setModals({ ...modals, note: open })}
        onAdd={handleAddNote}
      />
      <ResolveConfirmModal 
        complaint={selectedComplaint}
        open={modals.resolve}
        onOpenChange={(open) => setModals({ ...modals, resolve: open })}
        onResolve={handleResolve}
      />
      <RejectConfirmModal 
        complaint={selectedComplaint}
        open={modals.reject}
        onOpenChange={(open) => setModals({ ...modals, reject: open })}
        onReject={handleReject}
      />
      <SetTimelineModal 
        complaint={selectedComplaint}
        open={modals.timeline}
        onOpenChange={(open) => setModals({ ...modals, timeline: open })}
        onUpdate={handleSetTimeline}
      />

      {/* Image Viewer Modal */}
      <Dialog open={modals.imageModal} onOpenChange={(open) => setModals({ ...modals, imageModal: open })}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Complaint Image - #{selectedComplaint?.id?.slice(-8)}</DialogTitle>
          </DialogHeader>
          {selectedComplaint?.imageUrl && (
            <img 
              src={selectedComplaint.imageUrl} 
              alt="Complaint" 
              className="w-full h-auto rounded-lg object-cover max-h-96"
            />
          )}
        </DialogContent>
      </Dialog>
    </Table>
  );
}
