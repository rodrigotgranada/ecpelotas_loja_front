'use client';

import { useAuthStore } from '@/store/useAuthStore';
import { useCartStore } from '@/store/useCartStore';
import { PDV_BASE_PATH, isPdvStaffRole } from '@/shared/constants/staff-access';
import { storefrontService } from '../services/storefront.service';

export const useStorefrontHeader = () => {
  const user = useAuthStore((s) => s.user);
  const accessToken = useAuthStore((s) => s.accessToken);
  const hasHydrated = useAuthStore((s) => s.hasHydrated);
  const logoutStore = useAuthStore((s) => s.logout);
  const items = useCartStore((s) => s.items);

  const portalUrl = process.env.NEXT_PUBLIC_PORTAL_URL || 'http://localhost:7999';
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const isLoggedIn = Boolean(hasHydrated && user && accessToken);
  const canAccessStorePanel = Boolean(isLoggedIn && isPdvStaffRole(user?.role));

  const handleLogout = async () => {
    await storefrontService.logoutCustomer();
    logoutStore();
  };

  return {
    user,
    isLoggedIn,
    itemCount,
    canAccessStorePanel,
    storePanelRoute: PDV_BASE_PATH,
    portalUrl,
    handleLogout,
  };
};
