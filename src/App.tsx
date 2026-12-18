import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { CookieNotice, MobileFloatingActions } from './components/MobileFloatingActions';
import { DEFAULT_CMS_CONTENT } from './data/defaultContent';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage, PrivacyPolicyPage, TermsPage } from './pages/LegalPages';
import { ProjectsPage } from './pages/ProjectsPage';
import { ServicesPage } from './pages/ServicesPage';
import { WhyChooseUsPage } from './pages/WhyChooseUsPage';
import type { CmsContent } from './types/site';

interface PageSeoMeta {
  title: string;
  description: string;
}

const ROUTE_SEO_META: Record<string, PageSeoMeta> = {
  '/': {
    title: 'Solution Hub Consulting | Highway Engineering & NOC Consultancy',
    description:
      'Complete engineering & NOC solutions under one roof. NHAI/PWD access permissions, DM NOC, topographical surveys, geotechnical investigation & retail outlet construction.',
  },
  '/about': {
    title: 'About Us | Solution Hub Consulting — Bhopal',
    description:
      'Learn about Solution Hub Consulting, our association with MoRTH, IOCL, BPCL, HPCL, Jio-bp, Nayara & HMEL, and our infrastructure engineering collaborations.',
  },
  '/services': {
    title: 'Services | NOC Approvals, Surveys, DPR & Retail Outlet Construction',
    description:
      'Explore our 5 specialized service categories: NOC & Approval Services, Surveys & Investigation, Engineering & Consultancy, Construction Services, and Liaisoning.',
  },
  '/projects': {
    title: 'Projects | Ongoing & NRO Phase 4 Completed Infrastructure Work',
    description:
      'View Solution Hub Consulting ongoing highway projects (UPDHD-063, UPDHD-066) and completed NRO Phase 4 (2021–2024) sites across MP, CG, and UP.',
  },
  '/why-choose-us': {
    title: 'Why Choose Us | Design · Engineer · Deliver — Solution Hub Consulting',
    description:
      'Experienced engineering team, timely delivery, reliable solutions, fast NOC approvals, and long-term client satisfaction.',
  },
  '/contact': {
    title: 'Contact Us | Solution Hub Consulting Bhopal (7987478279)',
    description:
      'Request an engineering quote or NOC consultation. Reach Solution Hub Consulting at A-51 Abhyudayam Janki Residency, Hinotiya Alam, Bhopal 462020.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | Solution Hub Consulting',
    description: 'Privacy policy and enquiry data handling guidelines for Solution Hub Consulting.',
  },
  '/terms': {
    title: 'Terms of Service | Solution Hub Consulting',
    description: 'Terms of service for Solution Hub Consulting website and engineering enquiries.',
  },
};

function parseRoute(fullPath: string): { pathname: string; hash: string; queryService: string } {
  try {
    const url = new URL(fullPath, 'http://localhost');
    return {
      pathname: url.pathname.replace(/\/+$/, '') || '/',
      hash: url.hash.replace(/^#/, ''),
      queryService: url.searchParams.get('service') || '',
    };
  } catch {
    return { pathname: '/', hash: '', queryService: '' };
  }
}

export default function App() {
  const [routeState, setRouteState] = useState(() =>
    parseRoute(window.location.pathname + window.location.search + window.location.hash)
  );
  const [cms, setCms] = useState<CmsContent>(DEFAULT_CMS_CONTENT);

  // Fetch live CMS overrides from backend
  useEffect(() => {
    fetch('/api/cms')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: CmsContent | null) => {
        if (data && Array.isArray(data.services) && Array.isArray(data.projects)) {
          setCms(data);
        }
      })
      .catch(() => {
        // retain bundled DEFAULT_CMS_CONTENT
      });
  }, []);

  // Optional GA4 & Search Console verification injection if env vars configured
  useEffect(() => {
    const gaId = (import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined)?.trim();
    const gscToken = (import.meta.env.VITE_GSC_VERIFICATION as string | undefined)?.trim();

    if (gscToken && !document.querySelector('meta[name="google-site-verification"]')) {
      const meta = document.createElement('meta');
      meta.name = 'google-site-verification';
      meta.content = gscToken;
      document.head.appendChild(meta);
    }

    if (gaId && !document.getElementById('ga4-script')) {
      const script = document.createElement('script');
      script.id = 'ga4-script';
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
      document.head.appendChild(script);

      const inline = document.createElement('script');
      inline.text = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config',${JSON.stringify(gaId)});`;
      document.head.appendChild(inline);
    }
  }, []);

  // Sync browser back/forward navigation
  useEffect(() => {
    const handlePopState = () => {
      setRouteState(
        parseRoute(window.location.pathname + window.location.search + window.location.hash)
      );
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Update SEO metadata per route
  useEffect(() => {
    const meta = ROUTE_SEO_META[routeState.pathname] || {
      title: 'Page Not Found | Solution Hub Consulting',
      description: 'Solution Hub Consulting — Complete Engineering & NOC Solutions Under One Roof.',
    };
    document.title = meta.title;

    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', meta.title);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', meta.description);

    if (routeState.hash) {
      window.setTimeout(() => {
        const el = document.getElementById(routeState.hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [routeState]);

  const navigate = useCallback((targetPath: string) => {
    window.history.pushState({}, '', targetPath);
    setRouteState(parseRoute(targetPath));
  }, []);

  const handleEnquireService = useCallback(
    (serviceTitle: string) => {
      const target = `/contact?service=${encodeURIComponent(serviceTitle)}`;
      navigate(target);
    },
    [navigate]
  );

  const renderPage = () => {
    switch (routeState.pathname) {
      case '/':
        return <HomePage cms={cms} onNavigate={navigate} />;
      case '/about':
        return <AboutPage onNavigate={navigate} />;
      case '/services':
        return (
          <ServicesPage services={cms.services} onEnquireService={handleEnquireService} />
        );
      case '/projects':
        return <ProjectsPage projects={cms.projects} />;
      case '/why-choose-us':
        return <WhyChooseUsPage onNavigate={navigate} />;
      case '/contact':
        return (
          <ContactPage services={cms.services} initialService={routeState.queryService} />
        );
      case '/privacy-policy':
        return <PrivacyPolicyPage onNavigate={navigate} />;
      case '/terms':
        return <TermsPage onNavigate={navigate} />;
      default:
        return <NotFoundPage onNavigate={navigate} />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0B1F4B]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-[#F26A1B] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Header currentPath={routeState.pathname} onNavigate={navigate} />

      <main id="main-content" className="flex-1">
        {renderPage()}
      </main>

      <CookieNotice onNavigate={navigate} />
      <Footer onNavigate={navigate} />
      <MobileFloatingActions />
    </div>
  );
}
