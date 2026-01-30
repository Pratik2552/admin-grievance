'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bug, LayoutDashboard, Users } from 'lucide-react';
import { cn } from '@/lib/utils';
import { SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Users & Departments', href: '/dashboard/users', icon: Users },
];

function NavContent() {
  const pathname = usePathname();
  return (
    <nav className="flex-1 space-y-1 p-4">
      {navigation.map((item) => (
        <Link
          key={item.name}
          href={item.href}
          className={cn(
            'flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary',
            pathname.startsWith(item.href) && item.href !== '/dashboard' ? 'bg-muted text-primary' : (pathname === '/dashboard' && item.href === '/dashboard' ? 'bg-muted text-primary' : ''),
          )}
        >
          <item.icon className="h-4 w-4" />
          {item.name}
        </Link>
      ))}
    </nav>
  );
}

export function DesktopSidebar() {
  return (
    <aside className="hidden md:flex w-64 flex-col border-r bg-card">
      <div className="flex h-16 items-center border-b px-6">
        <Link href="/dashboard" className="flex items-center gap-2 font-semibold">
          <Bug className="h-6 w-6 text-primary" />
          <span>Public Complaint Hub</span>
        </Link>
      </div>
      <NavContent />
    </aside>
  );
}

export function MobileSidebar() {
    return (
        <SheetContent side="left" className="p-0 flex flex-col w-64">
            <SheetHeader className="p-4 border-b">
                <SheetTitle>
                    <Link href="/dashboard" className="flex items-center gap-2 font-semibold">
                        <Bug className="h-6 w-6 text-primary" />
                        <span>Public Complaint Hub</span>
                    </Link>
                </SheetTitle>
            </SheetHeader>
            <NavContent />
        </SheetContent>
    )
}
