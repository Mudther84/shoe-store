import type { Metadata } from 'next'
import { AuthPage } from '@/components/auth-page'

export const metadata: Metadata = {
  title: 'Create an account — goodform.',
  description: 'Create your goodform account. Registration page preview.',
}

export default function RegisterPage() {
  return <AuthPage mode="register" />
}
