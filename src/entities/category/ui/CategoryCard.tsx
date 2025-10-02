import { useState } from "react";
import s from "./CategoryCard.module.css";
import type { Category } from "../model/types";

type Props = {
  category: Category;
  className?: string;
};

export function CategoryCard({ category, className }: Props) {
  const [loaded, setLoaded] = useState(false);
  const initial = category.name?.[0]?.toUpperCase() ?? "C";

  return (
    <article className={[s.card, className].filter(Boolean).join(" ")}>
      {!category.enabled && <span className={s.badge}>Hidden</span>}

      <div className={s.media}>
        {category.imageUrl ? (
          <img
            className={[s.img, loaded ? s.imgLoaded : ""].join(" ")}
            src={category.imageUrl}
            alt={category.name}
            loading="lazy"
            onLoad={() => setLoaded(true)}
          />
        ) : (
          <div className={s.placeholder}>{initial}</div>
        )}
      </div>

      <div className={s.body}>
        <h3 className={s.title} title={category.name}>
          {category.name}
        </h3>
        {typeof category.productCount === "number" && (
          <div className={s.count}>{category.productCount} items</div>
        )}
      </div>
    </article>
  );
}