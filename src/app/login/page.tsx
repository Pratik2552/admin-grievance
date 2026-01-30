'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AlertCircle } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { adminApi } from '@/lib/api';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Call backend login endpoint
      const response = await adminApi.login(email, password);

      // Check if user is an admin
      if (!response.role?.startsWith('admin_')) {
        setError('Only admin users can access this dashboard');
        setLoading(false);
        return;
      }

      // Store admin info and token in localStorage
      localStorage.setItem('adminUser', JSON.stringify({
        id: response._id,
        email: response.email || email,
        role: response.role,
        name: response.name,
        token: response.token,
      }));

      // Redirect to dashboard
      router.push('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Login failed. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center space-y-2">
          <CardTitle className="text-3xl font-bold">Admin Dashboard</CardTitle>
          <CardDescription>Role-based Grievance Management System</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input 
                id="email" 
                type="email" 
                placeholder="admin@nashik.gov.in" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input 
                id="password" 
                type="password" 
                placeholder="••••••••"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? 'Logging in...' : 'Login'}
            </Button>
          </form>

          {/* Instructions */}
          <div className="mt-6 pt-6 border-t space-y-3">
            <p className="text-sm font-semibold text-slate-900">📝 First time? Create Admin Account:</p>
            <div className="space-y-2 text-xs text-slate-600 bg-blue-50 p-3 rounded border border-blue-200">
              <p>1. Sign up on the citizen frontend with role: <span className="font-mono bg-white px-2 py-1 rounded">admin_road</span></p>
              <p>2. Verify your email</p>
              <p>3. Return here and login with same credentials</p>
              <p className="mt-2 font-semibold text-blue-900">🔐 Roles available:</p>
              <ul className="list-disc list-inside space-y-1">
                <li>admin_road - Road Department</li>
                <li>admin_water - Water Department</li>
                <li>admin_garbage - Garbage Department</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
