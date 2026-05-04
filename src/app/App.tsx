import { RouterProvider } from 'react-router';
import { router } from './routes';
import '../styles/custom.css';

export default function App() {
  return <RouterProvider router={router} />;
}