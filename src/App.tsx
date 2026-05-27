import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './layouts/Layout';
import Home from './pages/Home';
import Services from './pages/Services';
import SeoServicesMaster from './pages/services/SeoServicesMaster';
import AiAutomationMaster from './pages/services/AiAutomationMaster';
import WebDesignMaster from './pages/services/WebDesignMaster';
import LocalSeo from './pages/services/subservices/LocalSeo';
import Process from './pages/Process';
import CaseStudies from './pages/CaseStudies';
import About from './pages/About';
import FAQ from './pages/FAQ';
import Contact from './pages/Contact';
import Blog from './pages/Blog';
import { ScrollToTop } from './components/common/ScrollToTop';
import { useRgbClickEffect } from './hooks/useRgbClickEffect';

function App() {
  useRgbClickEffect();

  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="services" element={<Services />} />
          
          {/* Master Service Pages */}
          <Route path="services/seo-services" element={<SeoServicesMaster />} />
          <Route path="services/ai-automation" element={<AiAutomationMaster />} />
          <Route path="services/web-design-development" element={<WebDesignMaster />} />
          
          {/* Subservice Pages */}
          <Route path="services/seo-services/local-seo" element={<LocalSeo />} />

          {/* Legacy Redirects */}
          <Route path="services/seo" element={<Navigate to="/services/seo-services" replace />} />
          <Route path="services/web-development" element={<Navigate to="/services/web-design-development" replace />} />

          {/* Main Pages */}
          <Route path="process" element={<Process />} />
          <Route path="case-studies" element={<CaseStudies />} />
          <Route path="about" element={<About />} />
          <Route path="blog" element={<Blog />} />
          <Route path="faq" element={<FAQ />} />
          <Route path="contact" element={<Contact />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
