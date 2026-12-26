import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import useAuth from '../hooks/useAuth';

// Redirects to /auth ONLY after the persisted session check has finished
// and there is genuinely no user. Browser Back, Home, refresh, or a route
// remount while the session restores must never look like a logout.
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!loading && !user) {
      navigate('/auth', { replace: true, state: { from: location.pathname } });
    }
  }, [loading, user, navigate, location.pathname]);

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--color-primary-white)] relative z-50">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="animate-spin text-[var(--color-accent-orange)] w-10 h-10" />
          <p className="text-sm font-bold text-[var(--color-gray-mid)] tracking-widest uppercase">Verifying Access...</p>
        </div>
      </div>
    );
  }
  return children;
};

export default ProtectedRoute;
