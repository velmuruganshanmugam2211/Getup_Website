import React from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { ChristmasBanner } from './components/layout/ChristmasBanner';
import { TopBar } from './components/layout/TopBar';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { ScrollToTop } from './components/layout/ScrollToTop';
import { FloatingContactButtons } from './components/common/FloatingContactButtons';
import { ROUTES } from './routes/routeConfig';

import {
  Home,
  About,
  Services,
  ServiceDetailPage,
  Works,
  BlogPage,
  BlogArticlePage,
  ResourcesPage,
  EbooksPage,
  LocationsPage,
  LocationDetailPage,
  Team,
  Contact,
  Careers,
  NotFoundPage,
} from './pages';
import { ToastProvider } from './design-system';

const SiteLayout: React.FC = () => (
  <div className="flex flex-col min-h-screen bg-white text-[#111312] antialiased selection:bg-[#008000] selection:text-white">
    <ChristmasBanner />
    <TopBar />
    <Navbar />
    <div className="flex-grow">
      <Outlet />
    </div>
    <Footer />
    <FloatingContactButtons />
  </div>
);

export const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <Router>
          <ScrollToTop />
          <Routes>
            {/* Main Getup Digital Solutions Multi-Page Layout */}
            <Route element={<SiteLayout />}>
              <Route path={ROUTES.home} element={<Home />} />
              <Route path={ROUTES.about} element={<About />} />

              {/* Services */}
              <Route path={ROUTES.services} element={<Services />} />
              <Route path={ROUTES.serviceDetail} element={<ServiceDetailPage />} />

              {/* Portfolio */}
              <Route path={ROUTES.portfolio} element={<Works />} />
              <Route path={ROUTES.works} element={<Works />} />

              {/* Resources & Blog */}
              <Route path={ROUTES.resources} element={<ResourcesPage />} />
              <Route path={ROUTES.resourcesBlog} element={<BlogPage />} />
              <Route path={ROUTES.resourcesEbooks} element={<EbooksPage />} />
              <Route path={ROUTES.resourcesArticle} element={<BlogArticlePage />} />
              <Route path={ROUTES.blog} element={<BlogPage />} />
              <Route path={ROUTES.blogArticle} element={<BlogArticlePage />} />

              {/* Locations */}
              <Route path={ROUTES.locations} element={<LocationsPage />} />
              <Route path={ROUTES.locationDetail} element={<LocationDetailPage />} />

              {/* Company & Contact */}
              <Route path={ROUTES.team} element={<Team />} />
              <Route path={ROUTES.careers} element={<Careers />} />
              <Route path={ROUTES.contact} element={<Contact />} />

              {/* Explicit 404 Not Found Page */}
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </Router>
      </ToastProvider>
    </MotionConfig>
  );
};

export default App;
