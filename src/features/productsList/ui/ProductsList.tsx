import { Product, ProductCard } from 'entities/product';
import s from './ProductsList.module.css';
import { Link } from 'react-router-dom';
import { routes } from 'shared/config/routes';
import { CartControls } from 'features/cartControls';

type Props = {
  productsData: {
    data: Product[],
    isLoading: boolean
  }
}

export function ProductsList({ productsData }: Props) {

  const { data, isLoading } = productsData;

  if (isLoading) return <div className={s.loading}>Loading…</div>;

  return (
    <section className={s.container}>
      <h2 className={s.title}>All products</h2>

      {data.length === 0 ? (
        <div className={s.empty}>No products found</div>
      ) : (
        <div className={s.grid}>
          {data.map((p) => (
            <div key={p.id} className={s.cardWrap}>
              <Link to={routes.productById(p.id)} className={s.cardLink}>
                <ProductCard product={p} />
              </Link>
              <CartControls product={p} className={s.overlay} stopNavigation />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
