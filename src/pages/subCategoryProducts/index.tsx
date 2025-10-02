import { useParams } from "react-router-dom";
import { useGetProductsQuery } from "entities/product";
import { ProductsList } from "features/productsList";

export default function SubCategoryProductsPage() {
  const { subCategoryId } = useParams<{
    categoryId: string;
    subCategoryId: string;
  }>();

  const subId = Number(subCategoryId);

  const { data = [], ...rest } = useGetProductsQuery({ category: subId });
  const productsData = { data, ...rest };

  return (
    <section>
      <h2>Products in subcategory #{subId}</h2>
      <ProductsList productsData={productsData} />
    </section>
  );
}
