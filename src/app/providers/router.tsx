import { Suspense, lazy } from 'react';
import {
  createBrowserRouter,
  RouterProvider,
  Outlet,
} from 'react-router-dom';
import { routes } from 'shared/config/routes';
import { NavMenu } from 'widgets/navMenu';

const HomePage = lazy(() => import('pages/home'));
const CategoryProductsPage = lazy(() => import('pages/categoryProducts'));
const SubCategoryProductsPage = lazy(() => import('pages/subCategoryProducts'));
const ProductDetailsPage = lazy(() => import('pages/productDetails'));
const CartPage = lazy(() => import('pages/cart'));
const NotFoundPage = lazy(() => import('pages/notFound'));

function MainLayout() {
  return (
    <>
      <NavMenu />
      <main style={{ maxWidth: 1200, margin: '0 auto', padding: '16px' }}>
        <Suspense fallback={<div>Loading page…</div>}>
          <Outlet />
        </Suspense>
      </main>
    </>
  );
}

const router = createBrowserRouter([
  {
    path: routes.home,
    element: <MainLayout />,
    errorElement: <NotFoundPage />, 
    children: [
      { index: true, element: <HomePage /> },
      { path: routes.categoryPattern, element: <CategoryProductsPage /> },
      { path: routes.subcategoryPattern, element: <SubCategoryProductsPage /> },
      { path: routes.productPattern, element: <ProductDetailsPage /> },
      { path: routes.cart, element: <CartPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
