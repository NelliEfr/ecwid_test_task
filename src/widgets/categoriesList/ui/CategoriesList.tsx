import { Link } from "react-router-dom";
import { CategoryCard, useGetCategoriesQuery } from "entities/category";
import { routes } from "shared/config/routes";
import s from "./CategoriesList.module.css";

export function CategoriesList() {
  const { data = [], isLoading } = useGetCategoriesQuery();

  if (isLoading) return <div className={s.loading}>Loading categories…</div>;

  return (
    <section className={s.section}>
      <h2 className={s.title}>All categories</h2>

      {data.length === 0 ? (
        <div className={s.empty}>No categories</div>
      ) : (
        <div className={s.grid}>
          {data.map((c) => (
            <Link
              key={c.id}
              to={routes.categoryById(c.id)}
              style={{ textDecoration: "none" }}
              aria-label={`Open category ${c.name}`}
            >
              <CategoryCard category={c} />
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
