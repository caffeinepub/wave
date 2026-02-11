import { RouterProvider, createRouter, createRoute, createRootRoute } from '@tanstack/react-router';
import { WaveDataProvider } from './store/WaveDataContext';
import { ThemeProvider } from 'next-themes';
import { Toaster } from '@/components/ui/sonner';
import AppShell from './components/AppShell';
import DashboardPage from './pages/DashboardPage';
import InterestIncomePage from './pages/InterestIncomePage';
import PropertyDetailsPage from './pages/PropertyDetailsPage';
import MatchPLPage from './pages/MatchPLPage';
import CashflowPage from './pages/CashflowPage';

const rootRoute = createRootRoute({
  component: AppShell,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: DashboardPage,
});

const interestRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/interest',
  component: InterestIncomePage,
});

const propertyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/property',
  component: PropertyDetailsPage,
});

const matchRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/match',
  component: MatchPLPage,
});

const cashflowRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/cashflow',
  component: CashflowPage,
});

const routeTree = rootRoute.addChildren([indexRoute, interestRoute, propertyRoute, matchRoute, cashflowRoute]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <WaveDataProvider>
        <RouterProvider router={router} />
        <Toaster />
      </WaveDataProvider>
    </ThemeProvider>
  );
}

export default App;
