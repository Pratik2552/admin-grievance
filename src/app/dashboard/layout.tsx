import { Header } from '@/components/layout/header';
import { DesktopSidebar } from '@/components/layout/sidebar';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-screen w-full md:grid-cols-[256px_1fr]">
      <DesktopSidebar />
      <div className="flex flex-col">
        <Header />
        <main className="flex-1 p-4 sm:p-6 bg-background overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
