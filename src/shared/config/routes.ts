export const routes = {
    home: '/' as const,

    productById: (id: number | string) => `/products/${id}` as const,
    productPattern: '/products/:productId' as const,
  
    categoriesRoot: '/categories' as const,
    categoryById: (id: number | string) => `/categories/${id}` as const,
    categoryPattern: '/categories/:categoryId' as const,

    subcategoryPattern: '/categories/:categoryId/subcategories/:subCategoryId' as const,
    subcategoryById: (categoryId: number | string, subId: number | string) =>
    `/categories/${categoryId}/subcategories/${subId}` as const,
    
    cart: '/cart' as const,
};
  