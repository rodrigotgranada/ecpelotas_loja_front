'use client';

import { useMemo } from 'react';
import { useAuthStore } from '@/store/useAuthStore';
import { canAccessPdvScope, PdvScope } from '@/shared/constants/staff-access';

export const usePdvHome = <T extends { scope: PdvScope }>(cards: readonly T[]) => {
  const userRole = useAuthStore((s) => s.user?.role);

  const visibleCards = useMemo(
    () => cards.filter((card) => canAccessPdvScope(userRole, card.scope)),
    [cards, userRole],
  );

  return { visibleCards };
};
