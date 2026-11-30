export const PDV_BASE_PATH = '/alcateia-1908';

export type PdvScope = 'ALL' | 'SALES' | 'INVENTORY' | 'STAFF';

export const PDV_STAFF_ROLES: ReadonlySet<string> = new Set([
  'OWNER',
  'ADMIN',
  'STORE_MANAGER',
  'SELLER',
  'STOCK_CLERK',
]);

export const PDV_SCOPE_ROLES: Record<PdvScope, ReadonlySet<string>> = {
  ALL: PDV_STAFF_ROLES,
  SALES: new Set(['OWNER', 'ADMIN', 'STORE_MANAGER', 'SELLER']),
  INVENTORY: new Set(['OWNER', 'ADMIN', 'STORE_MANAGER', 'STOCK_CLERK']),
  STAFF: new Set(['OWNER', 'ADMIN', 'STORE_MANAGER']),
};

export const isPdvStaffRole = (role?: string | null): boolean =>
  Boolean(role && PDV_STAFF_ROLES.has(role.trim().toUpperCase()));

export const canAccessPdvScope = (
  role: string | undefined | null,
  scope: PdvScope,
): boolean => Boolean(role && PDV_SCOPE_ROLES[scope].has(role.trim().toUpperCase()));

export const getRequiredScopeForPdvPath = (pathname: string): PdvScope => {
  if (
    pathname.startsWith(`${PDV_BASE_PATH}/vendas`) ||
    pathname.startsWith(`${PDV_BASE_PATH}/balcao`)
  ) {
    return 'SALES';
  }
  if (
    pathname.startsWith(`${PDV_BASE_PATH}/notas`) ||
    pathname.startsWith(`${PDV_BASE_PATH}/kardex`)
  ) {
    return 'INVENTORY';
  }
  if (
    pathname.startsWith(`${PDV_BASE_PATH}/equipe`) ||
    pathname.startsWith(`${PDV_BASE_PATH}/configuracoes`)
  ) {
    return 'STAFF';
  }
  return 'ALL';
};

export const canAccessPdvPath = (
  role: string | undefined | null,
  pathname: string,
): boolean => canAccessPdvScope(role, getRequiredScopeForPdvPath(pathname));
