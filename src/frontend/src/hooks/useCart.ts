import type { CartItem, Product } from "@/types";
import { useCallback, useState } from "react";

interface UseCartReturn {
  items: CartItem[];
  itemCount: number;
  totalPrice: number;
  totalSavings: number;
  addItem: (
    product: Product,
    size: string,
    color: string,
    quantity?: number,
  ) => void;
  removeItem: (productId: string, size: string, color: string) => void;
  updateQuantity: (
    productId: string,
    size: string,
    color: string,
    quantity: number,
  ) => void;
  clearCart: () => void;
  hasItem: (productId: string, size?: string, color?: string) => boolean;
}

export function useCart(): UseCartReturn {
  const [items, setItems] = useState<CartItem[]>([]);

  const addItem = useCallback(
    (product: Product, size: string, color: string, quantity = 1) => {
      setItems((prev) => {
        const existing = prev.find(
          (i) =>
            i.productId === product.id && i.size === size && i.color === color,
        );
        if (existing) {
          return prev.map((i) =>
            i.productId === product.id && i.size === size && i.color === color
              ? { ...i, quantity: i.quantity + quantity }
              : i,
          );
        }
        return [
          ...prev,
          { productId: product.id, product, size, color, quantity },
        ];
      });
    },
    [],
  );

  const removeItem = useCallback(
    (productId: string, size: string, color: string) => {
      setItems((prev) =>
        prev.filter(
          (i) =>
            !(
              i.productId === productId &&
              i.size === size &&
              i.color === color
            ),
        ),
      );
    },
    [],
  );

  const updateQuantity = useCallback(
    (productId: string, size: string, color: string, quantity: number) => {
      if (quantity <= 0) {
        removeItem(productId, size, color);
        return;
      }
      setItems((prev) =>
        prev.map((i) =>
          i.productId === productId && i.size === size && i.color === color
            ? { ...i, quantity }
            : i,
        ),
      );
    },
    [removeItem],
  );

  const clearCart = useCallback(() => setItems([]), []);

  const hasItem = useCallback(
    (productId: string, size?: string, color?: string) => {
      return items.some(
        (i) =>
          i.productId === productId &&
          (size === undefined || i.size === size) &&
          (color === undefined || i.color === color),
      );
    },
    [items],
  );

  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);
  const totalPrice = items.reduce(
    (sum, i) => sum + i.product.price * i.quantity,
    0,
  );
  const totalSavings = items.reduce(
    (sum, i) => sum + (i.product.originalPrice - i.product.price) * i.quantity,
    0,
  );

  return {
    items,
    itemCount,
    totalPrice,
    totalSavings,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    hasItem,
  };
}
