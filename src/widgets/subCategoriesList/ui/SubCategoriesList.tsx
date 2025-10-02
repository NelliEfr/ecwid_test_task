import { Link } from "react-router-dom";
import s from "./SubcategoriesList.module.css";
import { routes } from "shared/config/routes";
import { useGetChildCategoriesQuery } from "entities/category";
import { CategoryCard } from "entities/category";

type Props = { parentId: number };

export function SubCategoriesList({ parentId }: Props) {
  const { data = [], isLoading } = useGetChildCategoriesQuery(parentId);

  if (isLoading) return <div className={s.loading}>Loading subcategories…</div>;

  return (
    <section className={s.section}>
      <h2 className={s.title}>Subcategories</h2>
      {data.length === 0 ? (
        <div className={s.empty}>No subcategories</div>
      ) : (
        <div className={s.grid}>
          {data.map((c) => (
            <Link
              key={c.id}
              to={routes.subcategoryById(parentId, c.id)}
              style={{ textDecoration: "none" }}
              aria-label={`Open subcategory ${c.name}`}
            >
              <CategoryCard category={c} />
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
