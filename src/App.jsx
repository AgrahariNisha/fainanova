import { useEffect, useLayoutEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import HomePage from "./pages/HomePage";
import ContentPage from "./pages/ContentPage";
import AboutPage from "./pages/AboutPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import RequestQuotePage from "./pages/RequestQuotePage";
import CultivationPage from "./pages/CultivationPage";
import InfrastructurePage from "./pages/InfrastructurePage";
import GlobalMarketsPage from "./pages/GlobalMarketsPage";
import MediaPage from "./pages/MediaPage";

function ScrollToTop() {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  useEffect(() => {
    document.body.style.overflow = "";
    document.documentElement.style.overflow = "";
  }, []);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="cultivation" element={<CultivationPage />} />
          <Route path="media" element={<MediaPage />} />
          <Route path="products/export" element={<ContentPage />} />
          <Route path="products/import" element={<ContentPage />} />
          <Route path="products/:slug" element={<ProductDetailPage />} />
          <Route path="products" element={<ContentPage />} />
          <Route path="infrastructure" element={<InfrastructurePage />} />
          <Route path="certifications" element={<ContentPage />} />
          <Route path="markets" element={<GlobalMarketsPage />} />
          <Route path="request-quote" element={<RequestQuotePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
