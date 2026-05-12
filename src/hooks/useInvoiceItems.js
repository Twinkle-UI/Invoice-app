import { useCallback } from "react";

/**
 * useInvoiceItems(items, onItemsChange)
 * --------------------------------------
 * Custom hook providing add/remove/update helpers for invoice line items.
 * Stateless — wraps the parent's items array with memoized callbacks.
 */
export function useInvoiceItems(items, onItemsChange) {
  const addItem = useCallback(() => {
    const newItem = {
      id: Date.now(),
      title: "New Item",
      gstRate: 18,
      qty: 1,
      rate: 0,
    };
    onItemsChange([...items, newItem]);
  }, [items, onItemsChange]);

  const removeItem = useCallback(
    (id) => {
      onItemsChange(items.filter((item) => item.id !== id));
    },
    [items, onItemsChange]
  );

  const updateItem = useCallback(
    (id, field, value) => {
      const updated = items.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      );
      onItemsChange(updated);
    },
    [items, onItemsChange]
  );

  return { addItem, removeItem, updateItem };
}
