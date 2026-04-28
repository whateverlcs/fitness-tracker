import { createBrowserRouter } from 'react-router-dom';
import { RootLayout } from '@/layouts/RootLayout';
import { FitnessViewer } from '@/pages/FitnessViewer/FitnessViewer';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <FitnessViewer />,
      },
    ],
  },
]);
