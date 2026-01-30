import { redirect } from 'next/navigation';

export default function RootPage() {
  // The root page redirects to the login page.
  // In a real app, you would check for an existing session.
  redirect('/login');
}
