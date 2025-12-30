
import { createBrowserRouter } from 'react-router-dom'

import Signup from './components/Signup'
import Login from './components/Login'
import Dashboard from './components/Dashboard'
import ProtectedRoute from './components/ProtectedRoute'
import CartPage from './components/CartPage';


const router = createBrowserRouter([
  {
    path: '/',
    element: <Signup />,
  },
  {
    path: '/login',
    element: <Login />,
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: '/dashboard',
        element: <Dashboard />,
      },
      {
        path: '/cart',
        element: <CartPage />,
      },
    ],
  },
])

export default router
