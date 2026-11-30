'use client';

import { useEffect, useMemo } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/useAuthStore';
import { canAccessPdvPath } from '@/shared/constants/staff-access';
import { pdvService } from '../services/pdv.service';
import { PDV_ROUTES } from '../constants/pdv.routes';

export const usePdvShell = () => {
  const router = useRouter();
  const pathname = usePathname();
  const user = useAuthStore((s) => s.user);
  const accessToken = useAuthStore((s) => s.accessToken);
  const hasHydrated = useAuthStore((s) => s.hasHydrated);
  const logoutStore = useAuthStore((s) => s.logout);

  const isAuthorized = useMemo(() => {
    if (!user || !accessToken) return false;
    return canAccessPdvPath(user.role, pathname);
  }, [user, accessToken, pathname]);

  useEffect(() => {
    if (!hasHydrated) return;
    if (!user || !accessToken) {
      router.replace(PDV_ROUTES.LOGIN);
    }
  }, [hasHydrated, user, accessToken, router]);

  const handleLogout = async () => {
    await pdvService.logout();
    logoutStore();
    router.replace(PDV_ROUTES.LOGIN);
  };

  return {
    user,
    pathname,
    hasHydrated,
    isAuthenticated: Boolean(user && accessToken),
    isAuthorized,
    handleLogout,
  };
};
