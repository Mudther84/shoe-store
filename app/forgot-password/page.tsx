import type { Metadata } from 'next'
import { ForgotPasswordPage } from '@/components/forgot-password-page'

export const metadata: Metadata = {
  title: 'Reset your password — goodform.',
  description: 'Request a password reset for your goodform account.',
}

export default function ForgotPasswordRoute() {
  return <ForgotPasswordPage />
}
