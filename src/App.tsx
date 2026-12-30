import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { CartProvider } from './components/CartContext';
import { Layout } from './components/Layout';
import { WhatsAppProvider } from './components/WhatsAppContext';
import { AboutPage } from './pages/AboutPage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import { ArticlesPage } from './pages/ArticlesPage';
import { CartPage } from './pages/CartPage';
import { CategoryPage } from './pages/CategoryPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { ContactPage } from './pages/ContactPage';
import { DeliveryAreaPage } from './pages/DeliveryAreaPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ProductsPage } from './pages/ProductsPage';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <WhatsAppProvider>
        <CartProvider>
          <BrowserRouter basename={import.meta.env.BASE_URL}>
            <Layout>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/tentang-kami" element={<AboutPage />} />
                <Route path="/produk" element={<ProductsPage />} />
                <Route path="/kategori/:slug" element={<CategoryPage />} />
                <Route path="/produk/:slug" element={<ProductDetailPage />} />
                <Route path="/keranjang" element={<CartPage />} />
                <Route path="/checkout" element={<CheckoutPage />} />
                <Route path="/galeri" element={<GalleryPage />} />
                <Route path="/artikel" element={<ArticlesPage />} />
                <Route path="/artikel/:slug" element={<ArticleDetailPage />} />
                <Route path="/area-pengiriman" element={<DeliveryAreaPage />} />
                <Route path="/kontak" element={<ContactPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Layout>
          </BrowserRouter>
        </CartProvider>
      </WhatsAppProvider>
    </MotionConfig>
  );
}
