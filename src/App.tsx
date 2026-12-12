/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { AboutPage } from './pages/AboutPage';
import { AiAutomationPage } from './pages/AiAutomationPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { LocalSeoPage } from './pages/LocalSeoPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { WebsiteDevelopmentPage } from './pages/WebsiteDevelopmentPage';
import { RouterProvider, useRouter } from './utils/router';

function AppShell() {
  const { currentPath } = useRouter();

  const renderPage = () => {
    switch (currentPath) {
      case '/about':
        return <AboutPage />;
      case '/website-development':
        return <WebsiteDevelopmentPage />;
      case '/local-seo':
        return <LocalSeoPage />;
      case '/ai-automation':
        return <AiAutomationPage />;
      case '/portfolio':
        return <PortfolioPage />;
      case '/contact':
        return <ContactPage />;
      case '/':
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F3] text-[#202020]">
      <Navbar />
      <main id="main-content" className="flex-1">
        {renderPage()}
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <AppShell />
    </RouterProvider>
  );
}
