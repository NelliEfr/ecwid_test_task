import { useGetProductsQuery } from 'entities/product'
import { ProductsList } from 'features/productsList'
import React from 'react'
import { CategoriesList } from 'widgets/categoriesList'

export default function HomePage() {

    const { data = [], ...rest } = useGetProductsQuery();
    const productsData = { data, ...rest };

  return (
    <div>
        <CategoriesList />

        <section>
            <ProductsList productsData={productsData} />
        </section>
    </div>
  )
}
