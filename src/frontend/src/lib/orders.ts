import type { OrderStatus, PaymentMethod, ShippingAddress } from "@/types";

export interface StoredOrder {
  id: string;
  userId: string;
  date: string;
  status: OrderStatus;
  total: number;
  savings: number;
  paymentMethod: PaymentMethod;
  shippingAddress: ShippingAddress;
  createdAt: number;
  trackingId?: string;
  expectedDelivery?: string;
  items: {
    id: string;
    name: string;
    brand: string;
    size: string;
    color: string;
    qty: number;
    price: number;
    image: string;
  }[];
}

const ORDERS_STORAGE_KEY = "shringar_orders";

function readOrders(): StoredOrder[] {
  try {
    const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as StoredOrder[]) : [];
  } catch {
    return [];
  }
}

function writeOrders(orders: StoredOrder[]) {
  localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
}

export function getOrdersForUser(userId: string): StoredOrder[] {
  return readOrders()
    .filter((order) => order.userId === userId)
    .sort((a, b) => b.createdAt - a.createdAt);
}

export function getOrderForUser(
  userId: string,
  orderId: string,
): StoredOrder | null {
  return (
    readOrders().find(
      (order) => order.userId === userId && order.id === orderId,
    ) ?? null
  );
}

export function saveOrderForUser(order: StoredOrder) {
  const orders = readOrders();
  writeOrders([order, ...orders.filter((existing) => existing.id !== order.id)]);
}
