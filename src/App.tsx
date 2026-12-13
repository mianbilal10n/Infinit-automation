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
import { Link, RouterProvider, useRouter } from './utils/router';
import { usePageSeo } from './utils/seo';

function NotFoundView() {
  usePageSeo({
    title: '404 — Page Not Found | Infinit Automation',
    description: 'The requested page could not be found on Infinit Automation.',
    path: '/404',
    noindex: true,
  });

  return (
    <section className="bg-[#FAF8F3] py-24 sm:py-32">
      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-medium tracking-wide text-[#777777]">404 · Page Not Found</p>
        <h1 className="font-display mt-3 text-4xl font-semibold tracking-tight text-[#202020]">
          This Page Could Not Be Found
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#555555]">
          The URL you requested does not match an active page on Infinit Automation.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-lg bg-[#202020] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#333333]"
          >
            Back to Home
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center rounded-lg border border-[#E8E4DC] bg-white px-6 py-3 text-sm font-semibold text-[#202020] transition-colors hover:bg-[#F6F4EF]"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}

function AppShell() {
  const { currentPath } = useRouter();

  const renderPage = () => {
    switch (currentPath) {
      case '/':
        return <HomePage />;
      case '/about':
        return <AboutPage />;
      case '/website-development':
      case '/services':
        return <WebsiteDevelopmentPage />;
      case '/local-seo':
        return <LocalSeoPage />;
      case '/ai-automation':
        return <AiAutomationPage />;
      case '/portfolio':
        return <PortfolioPage />;
      case '/contact':
        return <ContactPage />;
      case '/404':
      default:
        return <NotFoundView />;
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
