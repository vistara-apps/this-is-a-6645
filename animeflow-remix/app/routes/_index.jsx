import { redirect } from '@remix-run/node';
import { useUser } from '../contexts/UserContext';

export function loader() {
  // Server-side redirect
  return redirect('/dashboard');
}

export default function Index() {
  const { isAuthenticated } = useUser();
  
  // Client-side redirect
  if (isAuthenticated) {
    return <div>Redirecting to dashboard...</div>;
  } else {
    return <div>Redirecting to login...</div>;
  }
}

