import React, { useRef } from 'react';
import ReactDOM from 'react-dom/client';
import { ThemeProvider } from '@material-tailwind/react';
import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom';

import './index.css';

// Layout
import Header from './layout/Header';
import Footer from './layout/Footer';

// Pages
import App from './App';
import ShoppingPage from './pages/ShoppingPage';
import AboutUsPage from './pages/AboutUsPage';
import ProductPage from './pages/ProductPage';
import BlogPage from './pages/BlogPage';
import ActividadesPage from './pages/ActividadesPage';
import NotFoundPage from './components/NotFoundPage';

// Toast
import { Toaster } from 'react-hot-toast';

// Layout principal con Header/Footer
const Layout = () => {
  const footerRef = useRef<HTMLDivElement>(null);

  const scrollToFooter = () => {
    footerRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  return (
    <div>
      <Toaster
        position="top-right"
        reverseOrder={false}
        toastOptions={{
          duration: 5000,
          success: { duration: 3000 },
          error: { duration: 5000 },
        }}
      />
      <Header onScrollToFooter={scrollToFooter} />
      <main style={{ minHeight: 'calc(100vh - 150px)' }}>
        <Outlet />
      </main>
      <Footer ref={footerRef} />
    </div>
  );
};

// Rutas públicas
const routes = [
  {
    path: '/',
    element: <Layout />,
    children: [
      { path: '/', element: <App /> },
      { path: 'tienda', element: <ShoppingPage /> },
      { path: 'nosotros', element: <AboutUsPage /> },
      { path: 'actividades', element: <ActividadesPage /> },
      { path: 'blog', element: <BlogPage /> },
      { path: 'product/:id', element: <ProductPage /> },
    ],
  },
  { path: '*', element: <NotFoundPage /> },
];

// Definición del router
const router = createBrowserRouter(routes);

// Render
const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('No se encontró el elemento root');

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <ThemeProvider>
      <RouterProvider router={router} />
    </ThemeProvider>
  </React.StrictMode>
);
