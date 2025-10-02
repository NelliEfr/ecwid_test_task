import { useParams } from "react-router-dom";
import { useGetProductByIdQuery } from "entities/product";
import DOMPurify from "dompurify";
import s from './index.module.css'
import { CartControls } from "features/cartControls";

function formatPrice(value: number | null | undefined, currency = "USD") {
  if (value == null) return "—";
  try {
    return new Intl.NumberFormat(undefined, { style: "currency", currency }).format(value);
  } catch {
    return value.toFixed(2);
  }
}

export default function ProductDetailsPage() {
  const { productId } = useParams<{ productId: string }>();
  const id = Number(productId);

  const { data, isLoading, isError } = useGetProductByIdQuery(id, {
    skip: Number.isNaN(id),
  });

  console.log(data);

  const {
    name,
    price,
    sku,
    enabled,
    imageUrl,
    description
  } = data || {};

  const safeHtml =
  typeof description === "string"
    ? DOMPurify.sanitize(description, {
        ALLOWED_TAGS: [
          "p","strong","em","u","br","ul","ol","li","div","span","a",
          "table","thead","tbody","tr","th","td","blockquote","code","pre","h3","h4","h5","h6"
        ],
        ALLOWED_ATTR: ["href","title","target","rel"],
      })
    : "";

  if (Number.isNaN(id)) return <div>Invalid product id</div>;
  if (isLoading) return <div>Loading…</div>;
  if (isError || !data) return <div>Product not found</div>;

  return (
    <section className={s.wrap}>
      <div className={s.media}>
        {imageUrl ? (
          <img className={s.img} src={imageUrl} alt={name} loading="eager" />
        ) : (
          <div className={s.placeholder} aria-label="No image">
            {name?.[0]?.toUpperCase() ?? "P"}
          </div>
        )}
      </div>

      <div className={s.info}>
        <header className={s.header}>
          <h1 className={s.title}>{name ?? `Product #${id}`}</h1>
          <div className={s.badges}>
            <span className={`${s.pill} ${enabled ? s.ok : s.muted}`}>
              {enabled ? "Available" : "Hidden"}
            </span>
            {sku && <span className={s.pill}>SKU: {sku}</span>}
          </div>
        </header>

        <div className={s.priceRow}>
          <div className={s.priceLabel}>Price</div>
          <div className={s.priceValue}>{formatPrice(price)}</div>
        </div>

        <div className={s.descCard}>
            {safeHtml ? (
            <div
                className={s.descHtml}
                dangerouslySetInnerHTML={{ __html: safeHtml }}
            />
            ) : (
            <div className={s.descEmpty}>No description provided</div>
            )}
        </div>

        <div className={s.priceRow} style={{ justifyContent: "space-between" }}>
            <div>
                <div className={s.priceLabel}>Price</div>
                <div className={s.priceValue}>{formatPrice(price)}</div>
            </div>
            <CartControls product={data} />
        </div>
      </div>
    </section>
  );
}
