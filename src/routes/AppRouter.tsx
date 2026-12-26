import { lazy, Suspense } from 'react';
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom';
import { Skeleton } from '@/components/ui/Skeleton';
import { MainLayout } from '@/layouts/MainLayout';

const HomePage = lazy(() => import('@/features/home/pages/HomePage'));
const CatalogPage = lazy(() => import('@/features/products/pages/CatalogPage'));
const ProductDetailPage = lazy(() => import('@/features/products/pages/ProductDetailPage'));
const WishlistPage = lazy(() => import('@/features/wishlist/pages/WishlistPage'));
const CartPage = lazy(() => import('@/features/cart/pages/CartPage'));
const CheckoutPage = lazy(() => import('@/features/checkout/pages/CheckoutPage'));
const OrderConfirmationPage = lazy(
  () => import('@/features/orders/pages/OrderConfirmationPage'),
);
const OurStoryPage = lazy(() => import('@/features/home/pages/OurStoryPage'));
const RecipesPage = lazy(() => import('@/features/recipes/pages/RecipesPage'));
const RecipeDetailPage = lazy(() => import('@/features/recipes/pages/RecipeDetailPage'));
const ContactPage = lazy(() => import('@/features/contact/pages/ContactPage'));
const FaqPage = lazy(() => import('@/features/contact/pages/FaqPage'));
const PolicyPage = lazy(() => import('@/features/contact/pages/PolicyPage'));
const NotFoundPage = lazy(() => import('@/features/home/pages/NotFoundPage'));

function RouteFallback() {
  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-12 sm:px-6 lg:px-8">
      <Skeleton className="h-12 w-64" />
      <Skeleton className="h-72 w-full rounded-3xl" />
      <div className="grid gap-6 sm:grid-cols-3">
        <Skeleton className="h-64 rounded-3xl" />
        <Skeleton className="h-64 rounded-3xl" />
        <Skeleton className="h-64 rounded-3xl" />
      </div>
    </div>
  );
}

function withSuspense(element: React.ReactNode) {
  return <Suspense fallback={<RouteFallback />}>{element}</Suspense>;
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: withSuspense(<HomePage />) },
      { path: 'shop', element: withSuspense(<CatalogPage mode="shop" />) },
      { path: 'category/dry-non-veg', element: <Navigate to="/shop" replace /> },
      { path: 'category/:slug', element: withSuspense(<CatalogPage mode="category" />) },
      { path: 'search', element: withSuspense(<CatalogPage mode="search" />) },
      { path: 'products/:slug', element: withSuspense(<ProductDetailPage />) },
      { path: 'wishlist', element: withSuspense(<WishlistPage />) },
      { path: 'cart', element: withSuspense(<CartPage />) },
      { path: 'checkout', element: withSuspense(<CheckoutPage />) },
      {
        path: 'order-confirmation/:orderId',
        element: withSuspense(<OrderConfirmationPage />),
      },
      { path: 'our-story', element: withSuspense(<OurStoryPage />) },
      { path: 'recipes', element: withSuspense(<RecipesPage />) },
      { path: 'recipes/:slug', element: withSuspense(<RecipeDetailPage />) },
      { path: 'contact', element: withSuspense(<ContactPage />) },
      { path: 'faq', element: withSuspense(<FaqPage />) },
      { path: 'shipping-policy', element: withSuspense(<PolicyPage type="shipping" />) },
      { path: 'return-refund-policy', element: withSuspense(<PolicyPage type="returns" />) },
      { path: 'privacy-policy', element: withSuspense(<PolicyPage type="privacy" />) },
      { path: 'terms-and-conditions', element: withSuspense(<PolicyPage type="terms" />) },
      { path: '*', element: withSuspense(<NotFoundPage />) },
    ],
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
