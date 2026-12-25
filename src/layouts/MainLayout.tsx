import { Outlet, ScrollRestoration } from 'react-router-dom';
import { BackToTopButton } from '@/components/common/BackToTopButton';
import { SearchModal } from '@/components/common/SearchModal';
import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { MobileBottomBar } from '@/components/layout/MobileBottomBar';
import { ToastContainer } from '@/components/ui/ToastContainer';
import { CartDrawer } from '@/features/cart/components/CartDrawer';

export function MainLayout() {
  return (
    <div className="flex min-h-dvh flex-col bg-cream-200 text-earth-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-chilli-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <AnnouncementBar />
      <Header />

      <main id="main-content" className="flex-1">
        <Outlet />
      </main>

      <Footer />
      <MobileBottomBar />
      <BackToTopButton />
      <CartDrawer />
      <SearchModal />
      <ToastContainer />
      <ScrollRestoration />
    </div>
  );
}
