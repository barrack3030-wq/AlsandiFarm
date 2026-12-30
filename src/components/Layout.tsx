import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { BackToTop } from './BackToTop';
import { CartDrawer } from './CartDrawer';
import { Footer } from './Footer';
import { Header } from './Header';
import { PageTransition } from './MotionPrimitives';
import { FloatingWhatsAppButton } from './WhatsAppButton';

export function Layout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-[#FFFDF8] text-[#29231F]">
      <Header />
      <main className="flex-1 overflow-x-clip">
        <PageTransition key={pathname}>{children}</PageTransition>
      </main>
      <Footer />
      <CartDrawer />
      <FloatingWhatsAppButton />
      <BackToTop />
    </div>
  );
}
