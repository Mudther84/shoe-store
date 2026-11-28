import type { Metadata } from 'next'
import { AdminProducts } from '@/components/admin-products'

export const metadata: Metadata = {
  title: 'Store admin demo — goodform.',
  description: 'Front-end product catalog management demo for goodform.',
}

export default function AdminPage() {
  return <AdminProducts />
}
