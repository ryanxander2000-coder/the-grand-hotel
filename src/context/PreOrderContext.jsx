import { useEffect, useMemo, useState } from 'react';
import { menuItems } from '../data/menuItems';
import PreOrderContext from './orderContext';

const STORAGE_KEY = 'grand-table-preorder';
const itemIds = new Set(menuItems.map((item) => item.id));

function readStoredItems() {
  try {
    const stored = sessionStorage.getItem(STORAGE_KEY);
    if (!stored) return {};

    const parsed = JSON.parse(stored);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};

    return Object.fromEntries(
      Object.entries(parsed).filter(([id, quantity]) =>
        itemIds.has(id) && Number.isInteger(quantity) && quantity > 0
      )
    );
  } catch (error) {
    console.error('Unable to restore the pre-order list from this session.', error);
    return {};
  }
}

export function PreOrderProvider({ children }) {
  const [items, setItems] = useState(readStoredItems);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      if (Object.keys(items).length === 0) {
        sessionStorage.removeItem(STORAGE_KEY);
      } else {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(items));
      }
    } catch (error) {
      console.error('Unable to save the pre-order list for this session.', error);
    }
  }, [items]);

  const value = useMemo(() => {
    const count = Object.values(items).reduce((total, quantity) => total + quantity, 0);
    const total = menuItems.reduce(
      (sum, item) => sum + item.price * (items[item.id] ?? 0),
      0
    );

    return {
      items,
      count,
      total,
      isOpen,
      addItem: (id) => {
        if (!itemIds.has(id)) return;
        setItems((current) => ({ ...current, [id]: (current[id] ?? 0) + 1 }));
      },
      setQuantity: (id, quantity) => {
        if (!itemIds.has(id)) return;
        if (quantity <= 0 && items[id] && Object.keys(items).length === 1) {
          setIsOpen(false);
        }
        setItems((current) => {
          if (quantity <= 0) {
            const next = { ...current };
            delete next[id];
            return next;
          }
          return { ...current, [id]: Math.floor(quantity) };
        });
      },
      removeItem: (id) => {
        if (items[id] && Object.keys(items).length === 1) setIsOpen(false);
        setItems((current) => {
          const next = { ...current };
          delete next[id];
          return next;
        });
      },
      open: () => setIsOpen(true),
      close: () => setIsOpen(false)
    };
  }, [isOpen, items]);

  return (
    <PreOrderContext.Provider value={value}>
      {children}
    </PreOrderContext.Provider>
  );
}
