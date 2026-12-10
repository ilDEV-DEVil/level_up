import { createBrowserRouter } from 'react-router-dom';
import HomePage from './pages/HomePage';
import DemoPage from './pages/DemoPage';

export const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <HomePage />,
    },
    {
      path: '/demo',
      element: <DemoPage />,
    },
  ],
  { basename: import.meta.env.BASE_URL }
);
