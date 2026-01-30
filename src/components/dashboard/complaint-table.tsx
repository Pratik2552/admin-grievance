'use client';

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
import { MoreHorizontal } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  DropdownMenuSeparator
} from "@/components/ui/dropdown-menu";
import type { Complaint } from "@/lib/types";
import { formatDistanceToNow } from 'date-fns';
import { cn } from '@/lib/utils';

type ComplaintTableProps = {
  complaints: Complaint[];
  // onEdit: (complaint: Complaint) => void;
  // onDelete: (complaintId: string) => void;
};

export function ComplaintTable({ complaints }: ComplaintTableProps) {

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
          <TableHead>Category</TableHead>
          <TableHead>Location</TableHead>
          <TableHead>Severity</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Assigned Dept.</TableHead>
          <TableHead>Reported</TableHead>
          <TableHead>
            <span className="sr-only">Actions</span>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {complaints.map((complaint) => (
          <TableRow key={complaint.id}>
            <TableCell className="font-medium">{complaint.id}</TableCell>
            <TableCell>{complaint.category}</TableCell>
            <TableCell>{complaint.location}</TableCell>
            <TableCell>
              <Badge variant={getSeverityBadgeVariant(complaint.severity)}>
                {complaint.severity}
              </Badge>
            </TableCell>
            <TableCell>
              <Badge className={cn(getStatusBadgeClass(complaint.status))}>
                {complaint.status}
              </Badge>
            </TableCell>
            <TableCell>{complaint.assignedTo}</TableCell>
            <TableCell>{formatDistanceToNow(new Date(complaint.reportedAt), { addSuffix: true })}</TableCell>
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
                  <DropdownMenuItem>Assign to department</DropdownMenuItem>
                  <DropdownMenuItem>Change priority</DropdownMenuItem>
                  <DropdownMenuItem>Update status</DropdownMenuItem>
                  <DropdownMenuItem>Add internal note</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>Mark as resolved</DropdownMenuItem>
                  <DropdownMenuItem className="text-destructive focus:text-destructive">Mark as rejected</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
