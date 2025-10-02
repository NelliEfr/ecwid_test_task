import { useMemo, useState } from "react";
import s from "./ProductCard.module.css";
import type { Product } from "../model/types";

type Props = {
  product: Product;
  currency?: string;  
  className?: string;
};

export function ProductCard({ product, currency = "USD", className }: Props) {
  const [imgLoaded, setImgLoaded] = useState(false);

  const priceLabel = useMemo(() => {
    if (product.price == null) return "—";
    try {
      return new Intl.NumberFormat(undefined, {
        style: "currency",
        currency,
        maximumFractionDigits: 2,
      }).format(product.price);
    } catch {
      return product.price.toFixed(2);
    }
  }, [product.price, currency]);

  const initial = product.name?.trim()?.[0]?.toUpperCase() ?? "P";

  return (
    <article className={[s.card, className].filter(Boolean).join(" ")}>
      {!product.enabled && <span className={s.badge}>Hidden</span>}

      <div className={s.media}>
        {product.imageUrl ? (
          <img
            className={[s.img, imgLoaded ? s.imgLoaded : ""].join(" ")}
            src={product.imageUrl}
            alt={product.name}
            loading="lazy"
            onLoad={() => setImgLoaded(true)}
          />
        ) : (
          <div className={s.placeholder} aria-label="No image">
            {initial}
          </div>
        )}
      </div>

      <div className={s.body}>
        <h3 className={s.title} title={product.name}>
          {product.name}
        </h3>
        <div className={s.price}>{priceLabel}</div>
      </div>
    </article>
  );
}
