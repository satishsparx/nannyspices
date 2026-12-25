import type { DemoOrder } from '@/types/domain';
import { safeReadStorage, safeWriteStorage } from '@/utils/storage';

const DEMO_ORDERS_KEY = 'nanny_spices_demo_orders_v1';

export const orderService = {
  async createDemoOrder(
    payload: Omit<DemoOrder, 'orderId' | 'createdAt' | 'isDemoOrder'>,
  ): Promise<DemoOrder> {
    const randomPart = Math.floor(1000 + Math.random() * 9000);
    const timestampPart = Date.now().toString().slice(-4);
    const order: DemoOrder = {
      ...payload,
      orderId: `NS-DEMO-${timestampPart}${randomPart}`,
      createdAt: new Date().toISOString(),
      isDemoOrder: true,
    };

    const existing = safeReadStorage<DemoOrder[]>(DEMO_ORDERS_KEY, []);
    const updated = [order, ...existing].slice(0, 20);
    safeWriteStorage(DEMO_ORDERS_KEY, updated);
    return order;
  },

  async getDemoOrderById(orderId: string): Promise<DemoOrder | null> {
    const existing = safeReadStorage<DemoOrder[]>(DEMO_ORDERS_KEY, []);
    return existing.find((o) => o.orderId === orderId) ?? null;
  },

  async getRecentDemoOrders(): Promise<DemoOrder[]> {
    return safeReadStorage<DemoOrder[]>(DEMO_ORDERS_KEY, []);
  },
};
