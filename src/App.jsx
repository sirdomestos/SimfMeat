import './styles/global.css';
import { lazy, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import SkeletonPage from './components/SkeletonPage';
import Seo from './components/Seo';
import OrgJsonLd from './components/OrgJsonLd';
import ScrollToTop from './components/ScrollToTop';

// Страницы грузятся отдельными чанками; пока грузятся — показываем скелетон
const MainPage = lazy(() => import('./pages/MainPage'));
const ProductsPage = lazy(() => import('./pages/ProductsPage'));
const BusinessPage = lazy(() => import('./pages/BusinessPage'));
const ContactsPage = lazy(() => import('./pages/ContactsPage'));
const NewsPage = lazy(() => import('./pages/NewsPage'));
const AdminPage = lazy(() => import('./admin/AdminPage'));

export default function App() {
  const isAdmin = useLocation().pathname.startsWith('/admin');

  return (
    <div>
      <ScrollToTop />
      {!isAdmin && <Header />}
      <OrgJsonLd />
      <main>
      <Suspense fallback={<SkeletonPage />}>
        <Routes>
          <Route path="*" element={<><Seo title="Страница не найдена" description="Такой страницы нет." noindex /><h1>404: Страница не найдена</h1></>} />
          <Route path="/" element={<MainPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/business" element={<BusinessPage />} />
          <Route path="/contacts" element={<ContactsPage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/skeleton" element={<><Seo title="Загрузка" description="Заглушка страницы" path="/skeleton" noindex /><SkeletonPage /></>} />
        </Routes>
      </Suspense>
      </main>
      {!isAdmin && <Footer />}
    </div>
  )
}
