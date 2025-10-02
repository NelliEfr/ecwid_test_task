import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { CartState, CartLine } from "./types";

const STORAGE_KEY = "cart:v1";

function load(): CartState | undefined {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : undefined;
  } catch { return undefined; }
}

function save(state: CartState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); 
}

const initialState: CartState = load() ?? { byId: {}, ids: [] };

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addLine: (s, a: PayloadAction<CartLine>) => {
      const { productId, qty } = a.payload;
      if (s.byId[productId]) {
        s.byId[productId].qty += qty || 1;
      } else {
        s.byId[productId] = { ...a.payload, qty: qty || 1 };
        s.ids.push(productId);
      }
      save(s);
    },
    inc: (s, a: PayloadAction<number>) => {
      const id = a.payload;
      if (s.byId[id]) s.byId[id].qty += 1;
      save(s);
    },
    dec: (s, a: PayloadAction<number>) => {
      const id = a.payload;
      const line = s.byId[id];
      if (!line) return;
      line.qty -= 1;
      if (line.qty <= 0) {
        delete s.byId[id];
        s.ids = s.ids.filter(x => x !== id);
      }
      save(s);
    },
    remove: (s, a: PayloadAction<number>) => {
      const id = a.payload;
      if (s.byId[id]) {
        delete s.byId[id];
        s.ids = s.ids.filter(x => x !== id);
        save(s);
      }
    },
    clear: (s) => {
      s.byId = {};
      s.ids = [];
      save(s);
    },
  },
});

export const { addLine, inc, dec, remove, clear } = cartSlice.actions;
export const cartReducer = cartSlice.reducer;
