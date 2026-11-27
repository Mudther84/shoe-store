import type { Metadata } from 'next'
import { AuthPage } from '@/components/auth-page'

export const metadata: Metadata = {
  title: 'Sign in — goodform.',
  description: 'Welcome back to goodform. Sign-in page preview.',
}

export default function LoginPage() {
  return <AuthPage mode="login" />
}
