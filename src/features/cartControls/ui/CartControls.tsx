import s from "./CartControls.module.css";
import { useCartItem } from "../model/useCartItem";
import type { Product } from "entities/product";

type Props = {
  product: Product;
  className?: string;
  stopNavigation?: boolean;
};

export function CartControls({ product, className, stopNavigation }: Props) {
  const { qty, add, plus, minus } = useCartItem(product);

  const stop = (e: React.MouseEvent) => {
    if (stopNavigation) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  if (!qty) {
    return (
      <div className={[s.wrap, className].filter(Boolean).join(" ")}>
        <button className={s.addBtn} onClick={(e) => { stop(e); add(); }}>
          Add to cart
        </button>
      </div>
    );
  }

  return (
    <div className={[s.wrap, className].filter(Boolean).join(" ")}>
      <div className={s.counter}>
        <button className={s.iconBtn} onClick={(e) => { stop(e); minus(); }}>–</button>
        <div className={s.qty}>{qty}</div>
        <button className={s.iconBtn} onClick={(e) => { stop(e); plus(); }}>+</button>
      </div>
    </div>
  );
}