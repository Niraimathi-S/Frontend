import { createBrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { ListPosts } from './components/ListPosts.jsx';
import { Login } from './components/Login.jsx';
import { ProtectedRoute } from './components/Protected.jsx';

const router = createBrowserRouter([
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/',
    element: <ProtectedRoute />,
    children: [
      {
        path: '/',
        element: <App />,
        children: [
          {
            path: 'posts',
            element: <ListPosts />,
          },
        ],
      },
    ],
  },
]);

export default router;
