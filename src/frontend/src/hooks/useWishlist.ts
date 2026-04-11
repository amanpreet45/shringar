import { useCallback, useState } from "react";

interface UseWishlistReturn {
  ids: Set<string>;
  add: (id: string) => void;
  remove: (id: string) => void;
  toggle: (id: string) => void;
  contains: (id: string) => boolean;
  count: number;
}

export function useWishlist(): UseWishlistReturn {
  const [ids, setIds] = useState<Set<string>>(new Set());

  const add = useCallback((id: string) => {
    setIds((prev) => new Set([...prev, id]));
  }, []);

  const remove = useCallback((id: string) => {
    setIds((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  }, []);

  const toggle = useCallback((id: string) => {
    setIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const contains = useCallback((id: string) => ids.has(id), [ids]);

  return { ids, add, remove, toggle, contains, count: ids.size };
}
