import { createBrowserRouter, type RouteObject } from 'react-router'
import { HomePage } from './pages/HomePage'
import { LoginPage } from './pages/LoginPage'
import { SignUpPage } from './pages/SignUpPage'

export const routes: RouteObject[] = [
  // Sends visitors without a valid token to /login.
  { path: '/', element: <HomePage /> },
  { path: '/login', element: <LoginPage /> },
  { path: '/cadastro', element: <SignUpPage /> },
]

export const router = createBrowserRouter(routes)
