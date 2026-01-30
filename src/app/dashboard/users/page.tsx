'use client';

import { useState } from 'react';
import { initialUsers } from '@/lib/data';
import type { User } from '@/lib/types';
import { UserTable } from '@/components/users/user-table';
import { UserForm } from '@/components/users/user-form';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function UserManagementPage() {
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | undefined>(undefined);

  const handleOpenForm = (user?: User) => {
    setEditingUser(user);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setEditingUser(undefined);
    setIsFormOpen(false);
  };

  const handleSubmitUser = (user: User) => {
    if (editingUser) {
      // Update existing user
      setUsers(users.map(u => u.id === user.id ? user : u));
    } else {
      // Add new user
      setUsers([...users, { ...user, id: `USR-${Date.now()}` }]);
    }
    handleCloseForm();
  };

  const handleDeleteUser = (userId: string) => {
    setUsers(users.filter(u => u.id !== userId));
  };

  return (
    <div className="container mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold tracking-tight">Department & User Management</h1>
        <Button onClick={() => handleOpenForm()}>
          <PlusCircle className="mr-2 h-4 w-4" /> Add User
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Users</CardTitle>
          <CardDescription>Manage administrators and their departments.</CardDescription>
        </CardHeader>
        <CardContent>
          <UserTable
            users={users}
            onEdit={handleOpenForm}
            onDelete={handleDeleteUser}
          />
        </CardContent>
      </Card>
      
      <UserForm
        isOpen={isFormOpen}
        onClose={handleCloseForm}
        onSubmit={handleSubmitUser}
        defaultValues={editingUser}
      />
    </div>
  );
}
