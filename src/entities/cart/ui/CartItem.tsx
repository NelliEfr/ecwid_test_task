import React from 'react';
import s from "./CartItem.module.css";
import type { CartLine } from "entities/cart";

type Props = {
  line: CartLine;
  onInc: (id: number) => void;
  onDec: (id: number) => void;
  onRemove: (id: number) => void;
  currency?: string;
};

function fmt(amount: number, currency = "USD") {
  return new Intl.NumberFormat(undefined, { style: "currency", currency }).format(amount);
}

export function CartItemComponent({ line, onInc, onDec, onRemove, currency }: Props) {
  return (
    <li className={s.item}>
      <div>
        <div className={s.itemTitle}>{line.title}</div>
        <div className={s.itemId}>#{line.productId}</div>
      </div>

      <div className={s.controls}>
        <button className={s.iconBtn} onClick={() => onDec(line.productId)} aria-label="Decrease quantity">–</button>
        <div className={s.qty}>{line.qty}</div>
        <button className={s.iconBtn} onClick={() => onInc(line.productId)} aria-label="Increase quantity">+</button>
      </div>

      <div className={s.price}>{fmt((line.price || 0) * line.qty, currency)}</div>

      <button className={s.removeBtn} onClick={() => onRemove(line.productId)}>
        Remove
      </button>
    </li>
  );
}

export const CartItem = React.memo(CartItemComponent);