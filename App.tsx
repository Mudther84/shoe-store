import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import StoreRoute from './app/page'
import AdminRoute from './app/admin/page'
import LoginRoute from './app/login/page'
import RegisterRoute from './app/register/page'
import ForgotPasswordRoute from './app/forgot-password/page'

const routeMetadata: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'goodform. — Good shoes. Better days.',
    description: 'A small collection of really comfortable shoes, made for wherever the day takes you.',
  },
  '/admin': {
    title: 'Store admin demo — goodform.',
    description: 'Front-end product catalog management demo for goodform.',
  },
  '/login': {
    title: 'Sign in — goodform.',
    description: 'Welcome back to goodform. Sign-in page preview.',
  },
  '/register': {
    title: 'Create an account — goodform.',
    description: 'Create your goodform account. Registration page preview.',
  },
  '/forgot-password': {
    title: 'Reset your password — goodform.',
    description: 'Request a password reset for your goodform account.',
  },
}

function RouteMetadata() {
  const { pathname } = useLocation()

  useEffect(() => {
    const metadata = routeMetadata[pathname] ?? routeMetadata['/']
    document.title = metadata.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', metadata.description)
  }, [pathname])

  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <RouteMetadata />
      <Routes>
        <Route path="/" element={<StoreRoute />} />
        <Route path="/admin" element={<AdminRoute />} />
        <Route path="/login" element={<LoginRoute />} />
        <Route path="/register" element={<RegisterRoute />} />
        <Route path="/forgot-password" element={<ForgotPasswordRoute />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
