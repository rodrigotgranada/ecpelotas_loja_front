import { PDV_BASE_PATH } from '@/shared/constants/staff-access';

export { PDV_BASE_PATH };

export const PDV_ROUTES = {
  HOME: PDV_BASE_PATH,
  LOGIN: `${PDV_BASE_PATH}/login`,
  SALES: `${PDV_BASE_PATH}/vendas`,
  COUNTER: `${PDV_BASE_PATH}/balcao`,
  PRODUCTS: `${PDV_BASE_PATH}/produtos`,
  INVOICES: `${PDV_BASE_PATH}/notas`,
  KARDEX: `${PDV_BASE_PATH}/kardex`,
  STAFF: `${PDV_BASE_PATH}/equipe`,
  SETTINGS: `${PDV_BASE_PATH}/configuracoes`,
} as const;
