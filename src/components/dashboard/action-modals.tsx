'use client';

import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import type { Complaint } from "@/lib/types";

// Change Priority Modal
export function ChangePriorityModal({ 
  complaint, 
  open, 
  onOpenChange, 
  onUpdate 
}: { 
  complaint: Complaint | null; 
  open: boolean; 
  onOpenChange: (open: boolean) => void;
  onUpdate: (priority: string) => void;
}) {
  const [priority, setPriority] = useState(complaint?.priority || 'Medium');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      onUpdate(priority);
      onOpenChange(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Change Priority</DialogTitle>
          <DialogDescription>
            Update priority for complaint #{complaint?.id?.slice(-8)}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Priority Level</Label>
            <Select value={priority} onValueChange={setPriority}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Low">🟢 Low</SelectItem>
                <SelectItem value="Medium">🟡 Medium</SelectItem>
                <SelectItem value="High">🟠 High</SelectItem>
                <SelectItem value="Critical">🔴 Critical</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex gap-3 justify-end pt-4">
            <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button onClick={handleSubmit} disabled={loading}>
              {loading ? 'Updating...' : 'Update Priority'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// Update Status Modal
export function UpdateStatusModal({ 
  complaint, 
  open, 
  onOpenChange, 
  onUpdate 
}: { 
  complaint: Complaint | null; 
  open: boolean; 
  onOpenChange: (open: boolean) => void;
  onUpdate: (status: string) => void;
}) {
  const [status, setStatus] = useState(complaint?.status || 'Pending');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      onUpdate(status);
      onOpenChange(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Update Status</DialogTitle>
          <DialogDescription>
            Change status for complaint #{complaint?.id?.slice(-8)}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Status</Label>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Pending">⏳ Pending</SelectItem>
                <SelectItem value="In Progress">🔄 In Progress</SelectItem>
                <SelectItem value="Resolved">✅ Resolved</SelectItem>
                <SelectItem value="Duplicate">🔗 Duplicate</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex gap-3 justify-end pt-4">
            <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button onClick={handleSubmit} disabled={loading}>
              {loading ? 'Updating...' : 'Update Status'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// Add Internal Note Modal
export function AddNoteModal({ 
  complaint, 
  open, 
  onOpenChange, 
  onAdd 
}: { 
  complaint: Complaint | null; 
  open: boolean; 
  onOpenChange: (open: boolean) => void;
  onAdd: (note: string) => void;
}) {
  const [note, setNote] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!note.trim()) {
      alert('Please enter a note');
      return;
    }
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      onAdd(note);
      setNote('');
      onOpenChange(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Internal Note</DialogTitle>
          <DialogDescription>
            Add a note for complaint #{complaint?.id?.slice(-8)}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <Textarea
            placeholder="Type your internal note here..."
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="min-h-[120px] resize-none"
          />
          <p className="text-xs text-slate-500">{note.length}/500 characters</p>
          <div className="flex gap-3 justify-end pt-4">
            <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button onClick={handleSubmit} disabled={loading || !note.trim()}>
              {loading ? 'Adding...' : 'Add Note'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// Resolve Confirmation Modal
export function ResolveConfirmModal({ 
  complaint, 
  open, 
  onOpenChange, 
  onResolve 
}: { 
  complaint: Complaint | null; 
  open: boolean; 
  onOpenChange: (open: boolean) => void;
  onResolve: () => void;
}) {
  const [loading, setLoading] = useState(false);

  const handleResolve = async () => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      onResolve();
      onOpenChange(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Mark as Resolved</DialogTitle>
          <DialogDescription>
            Are you sure you want to mark this complaint as resolved?
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="bg-green-50 border border-green-200 p-3 rounded">
            <p className="text-sm text-green-900">
              ✅ This will notify the citizen that their complaint has been resolved.
            </p>
          </div>
          <div className="flex gap-3 justify-end pt-4">
            <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button onClick={handleResolve} disabled={loading} className="bg-green-600 hover:bg-green-700">
              {loading ? 'Resolving...' : 'Mark as Resolved'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// Reject Confirmation Modal
export function RejectConfirmModal({ 
  complaint, 
  open, 
  onOpenChange, 
  onReject 
}: { 
  complaint: Complaint | null; 
  open: boolean; 
  onOpenChange: (open: boolean) => void;
  onReject: (reason: string) => void;
}) {
  const [reason, setReason] = useState('');
  const [loading, setLoading] = useState(false);

  const handleReject = async () => {
    if (!reason.trim()) {
      alert('Please enter a reason for rejection');
      return;
    }
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      onReject(reason);
      setReason('');
      onOpenChange(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Reject Complaint</DialogTitle>
          <DialogDescription>
            Provide a reason for rejecting this complaint
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <Textarea
            placeholder="Why are you rejecting this complaint?"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className="min-h-[120px] resize-none"
          />
          <p className="text-xs text-slate-500">{reason.length}/500 characters</p>
          <div className="bg-red-50 border border-red-200 p-3 rounded">
            <p className="text-sm text-red-900">
              ⚠️ The citizen will be notified about the rejection with the reason provided.
            </p>
          </div>
          <div className="flex gap-3 justify-end pt-4">
            <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button onClick={handleReject} disabled={loading || !reason.trim()} className="bg-red-600 hover:bg-red-700">
              {loading ? 'Rejecting...' : 'Reject Complaint'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// Set Timeline Modal
export function SetTimelineModal({ 
  complaint, 
  open, 
  onOpenChange, 
  onUpdate 
}: { 
  complaint: Complaint | null; 
  open: boolean; 
  onOpenChange: (open: boolean) => void;
  onUpdate: (days: number) => void;
}) {
  const [days, setDays] = useState('7');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      onUpdate(parseInt(days));
      onOpenChange(false);
    } finally {
      setLoading(false);
    }
  };

  const quickOptions = [
    { label: '3 Days', value: '3' },
    { label: '1 Week', value: '7' },
    { label: '2 Weeks', value: '14' },
    { label: '1 Month', value: '30' },
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Set Resolution Timeline</DialogTitle>
          <DialogDescription>
            Set a deadline for resolving complaint #{complaint?.id?.slice(-8)}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Quick Select</Label>
            <div className="grid grid-cols-2 gap-2">
              {quickOptions.map((option) => (
                <Button
                  key={option.value}
                  variant={days === option.value ? 'default' : 'outline'}
                  onClick={() => setDays(option.value)}
                  className="text-sm"
                >
                  {option.label}
                </Button>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="days">Or Enter Custom Days</Label>
            <Input
              id="days"
              type="number"
              min="1"
              max="365"
              value={days}
              onChange={(e) => setDays(e.target.value)}
              placeholder="Enter number of days"
            />
          </div>
          <div className="bg-blue-50 border border-blue-200 p-3 rounded">
            <p className="text-sm text-blue-900">
              ℹ️ Deadline will be set to: <strong>{new Date(Date.now() + parseInt(days) * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN')}</strong>
            </p>
          </div>
          <div className="flex gap-3 justify-end pt-4">
            <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button onClick={handleSubmit} disabled={loading || !days}>
              {loading ? 'Setting Timeline...' : 'Set Timeline'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
