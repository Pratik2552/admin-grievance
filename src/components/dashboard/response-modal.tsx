'use client';

import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { Complaint } from "@/lib/types";
import { AlertCircle, CheckCircle } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface ResponseModalProps {
  complaint: Complaint | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: { duration: string; actions: string; description: string }) => void;
}

export function ResponseModal({ complaint, open, onOpenChange, onSubmit }: ResponseModalProps) {
  const [duration, setDuration] = useState('');
  const [actions, setActions] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!duration || !actions || !description) {
      alert('Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      onSubmit({ duration, actions, description });
      
      setSuccess(true);
      setTimeout(() => {
        setDuration('');
        setActions('');
        setDescription('');
        setSuccess(false);
        onOpenChange(false);
      }, 1500);
    } catch (error) {
      alert('Error submitting response');
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Provide Response</DialogTitle>
          <DialogDescription>
            Complaint #{complaint?.id}
          </DialogDescription>
        </DialogHeader>

        {success ? (
          <div className="flex flex-col items-center justify-center py-8 space-y-4">
            <CheckCircle className="h-12 w-12 text-green-600" />
            <h3 className="text-lg font-semibold text-green-600">Response Submitted!</h3>
            <p className="text-sm text-slate-600 text-center">
              Your response has been sent to the user
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="duration">Expected Duration</Label>
              <Input
                id="duration"
                placeholder="e.g., 3-5 days, 1 week"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                required
              />
              <p className="text-xs text-slate-500">Estimated time to resolve this issue</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="actions">Actions Taken</Label>
              <Textarea
                id="actions"
                placeholder="Describe the actions you're taking to resolve this complaint..."
                value={actions}
                onChange={(e) => setActions(e.target.value)}
                required
                className="min-h-[100px] resize-none"
              />
              <p className="text-xs text-slate-500">{actions.length}/500 characters</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Response Description</Label>
              <Textarea
                id="description"
                placeholder="Provide a detailed response to the user about their complaint..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                className="min-h-[120px] resize-none"
              />
              <p className="text-xs text-slate-500">{description.length}/1000 characters</p>
            </div>

            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                This response will be sent to the user via email and visible in their complaint tracking page.
              </AlertDescription>
            </Alert>

            <div className="flex gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
                disabled={loading}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={loading}
                className="flex-1"
              >
                {loading ? 'Submitting...' : 'Send Response'}
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
