import { useDispatch, useSelector } from "react-redux";
import { addLine, inc, dec, selectCartQtyById } from "entities/cart";
import type { Product } from "entities/product";

export function useCartItem(product: Product) {
  const dispatch = useDispatch();
  const qty = useSelector(selectCartQtyById(product.id));

  const add = () => {
    dispatch(addLine({
      productId: product.id,
      title: product.name,
      price: product.price ?? 0,
      imageUrl: product.imageUrl,
      qty: 1,
    }));
  };
  const plus = () => dispatch(inc(product.id));
  const minus = () => dispatch(dec(product.id));

  return { qty, add, plus, minus };
}