import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "app/providers/store";

const ns = (s: RootState) => s.cart;

export const selectCartIds = (s: RootState) => ns(s).ids;
export const selectCartById = (s: RootState) => ns(s).byId;

export const selectCartLines = createSelector(
  [selectCartIds, selectCartById],
  (ids, byId) => ids.map((id) => byId[id])
);

export const selectCartTotals = createSelector([selectCartLines], (lines) => {
  let count = 0;
  let subtotal = 0;
  for (const l of lines) {
    count += l.qty;
    subtotal += (l.price || 0) * l.qty;
  }
  return { count, subtotal };
});

export const selectCartQtyById = (id: number) => (s: RootState) =>
  ns(s).byId[id]?.qty ?? 0;
