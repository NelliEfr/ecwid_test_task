import { useParams } from "react-router-dom";
import { useGetProductsQuery } from "entities/product";
import { SubCategoriesList } from "widgets/subCategoriesList";
import { ProductsList } from "features/productsList";

export default function CategoryProductsPage() {
  const { categoryId } = useParams<{ categoryId: string }>();
  const id = Number(categoryId);

  const { data = [], ...rest } = useGetProductsQuery({ category: id })

  const productsData = { data, ...rest };

  console.log(productsData);


  return (
    <>
        <h2>Category #{categoryId}</h2>
        <SubCategoriesList parentId={id} />
        <section>
            <ProductsList productsData={productsData} />
        </section>
    </>
  );
}
