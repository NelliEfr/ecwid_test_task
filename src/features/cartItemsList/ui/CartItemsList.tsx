import s from "./CartItemsList.module.css";
import { CartItem, type CartLine } from "entities/cart";


type Props = {
  lines: CartLine[];
  onInc: (id: number) => void;
  onDec: (id: number) => void;
  onRemove: (id: number) => void;
  currency?: string;
};

export function CartItemsList({ lines, onInc, onDec, onRemove, currency }: Props) {
  return (
    <ul className={s.list}>
      {lines.map((l) => (
        <CartItem
          key={l.productId}
          line={l}
          onInc={onInc}
          onDec={onDec}
          onRemove={onRemove}
          currency={currency}
        />
      ))}
    </ul>
  );
}
