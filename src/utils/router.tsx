import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

export type AppRoute =
  | '/'
  | '/about'
  | '/website-development'
  | '/local-seo'
  | '/ai-automation'
  | '/portfolio'
  | '/contact'
  | '/services'
  | '/404';

const VALID_ROUTES = new Set<string>([
  '/',
  '/about',
  '/website-development',
  '/local-seo',
  '/ai-automation',
  '/portfolio',
  '/contact',
  '/services',
]);

function normalizePath(rawPath: string): AppRoute {
  const pathOnly = rawPath.split('#')[0].split('?')[0];
  const trimmed = pathOnly === '/' ? '/' : pathOnly.replace(/\/+$/, '');
  if (VALID_ROUTES.has(trimmed)) {
    return trimmed as AppRoute;
  }
  return '/404';
}

interface RouterContextValue {
  currentPath: AppRoute;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue>({
  currentPath: '/',
  navigate: () => {},
});

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [currentPath, setCurrentPath] = useState<AppRoute>(() =>
    normalizePath(window.location.pathname)
  );

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((to: string) => {
    const [pathPart, hashPart] = to.split('#');
    const targetRoute = normalizePath(pathPart || '/');
    const currentNormalized = normalizePath(window.location.pathname);

    if (targetRoute !== currentNormalized || hashPart) {
      const nextUrl = hashPart ? `${targetRoute}#${hashPart}` : targetRoute;
      window.history.pushState({}, '', nextUrl);
      setCurrentPath(targetRoute);
    }

    if (hashPart) {
      requestAnimationFrame(() => {
        const targetEl = document.getElementById(hashPart);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <RouterContext.Provider value={{ currentPath, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
  children: React.ReactNode;
}

export function Link({ to, onClick, children, ...rest }: LinkProps) {
  const { navigate } = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.altKey ||
      e.ctrlKey ||
      e.shiftKey
    ) {
      return;
    }
    e.preventDefault();
    onClick?.(e);
    navigate(to);
  };

  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
