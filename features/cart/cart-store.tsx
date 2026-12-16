"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type ReactNode,
} from "react";
import type { CartItem } from "@/lib/catalog/types";
import { computeShipping, makeLineId } from "@/lib/catalog/types";

const STORAGE_KEY = "dh_cart_v1";

type CartState = { items: CartItem[]; hydrated: boolean };

type Action =
  | { type: "HYDRATE"; items: CartItem[] }
  | { type: "ADD"; item: Omit<CartItem, "lineId"> }
  | { type: "REMOVE"; lineId: string }
  | { type: "SET_QTY"; lineId: string; quantity: number }
  | { type: "CLEAR" };

function reducer(state: CartState, action: Action): CartState {
  switch (action.type) {
    case "HYDRATE":
      return { items: action.items, hydrated: true };
    case "ADD": {
      const lineId = makeLineId(action.item.productId, action.item.size, action.item.color);
      const existing = state.items.find((i) => i.lineId === lineId);
      if (existing) {
        const nextQty = Math.min(existing.quantity + action.item.quantity, Math.max(1, action.item.stock));
        return {
          ...state,
          items: state.items.map((i) => (i.lineId === lineId ? { ...i, quantity: nextQty } : i)),
        };
      }
      const quantity = Math.min(Math.max(1, action.item.quantity), Math.max(1, action.item.stock));
      return { ...state, items: [...state.items, { ...action.item, lineId, quantity }] };
    }
    case "REMOVE":
      return { ...state, items: state.items.filter((i) => i.lineId !== action.lineId) };
    case "SET_QTY": {
      const item = state.items.find((i) => i.lineId === action.lineId);
      if (!item) return state;
      const quantity = Math.min(Math.max(1, action.quantity), Math.max(1, item.stock));
      return {
        ...state,
        items: state.items.map((i) => (i.lineId === action.lineId ? { ...i, quantity } : i)),
      };
    }
    case "CLEAR":
      return { ...state, items: [] };
    default:
      return state;
  }
}

type CartContextValue = {
  items: CartItem[];
  hydrated: boolean;
  count: number;
  subtotal: number;
  shipping: number;
  total: number;
  addItem: (item: Omit<CartItem, "lineId">) => void;
  removeItem: (lineId: string) => void;
  setQty: (lineId: string, quantity: number) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { items: [], hydrated: false });

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          dispatch({ type: "HYDRATE", items: parsed as CartItem[] });
          return;
        }
      }
    } catch {
      // ignore corrupt storage
    }
    dispatch({ type: "HYDRATE", items: [] });
  }, []);

  useEffect(() => {
    if (!state.hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
    } catch {
      // ignore
    }
  }, [state.items, state.hydrated]);

  const value = useMemo<CartContextValue>(() => {
    const subtotal = state.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const shipping = computeShipping(subtotal);
    return {
      items: state.items,
      hydrated: state.hydrated,
      count: state.items.reduce((sum, i) => sum + i.quantity, 0),
      subtotal,
      shipping,
      total: subtotal + shipping,
      addItem: (item) => dispatch({ type: "ADD", item }),
      removeItem: (lineId) => dispatch({ type: "REMOVE", lineId }),
      setQty: (lineId, quantity) => dispatch({ type: "SET_QTY", lineId, quantity }),
      clear: () => dispatch({ type: "CLEAR" }),
    };
  }, [state]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
