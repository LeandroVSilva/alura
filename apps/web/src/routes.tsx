import { createBrowserRouter, Navigate, type RouteObject } from 'react-router'
import { LoginPage } from './pages/LoginPage'

export const routes: RouteObject[] = [
  { path: '/', element: <Navigate to="/login" replace /> },
  { path: '/login', element: <LoginPage /> },
  // TODO: { path: '/cadastro', element: <SignUpPage /> }
]

export const router = createBrowserRouter(routes)
