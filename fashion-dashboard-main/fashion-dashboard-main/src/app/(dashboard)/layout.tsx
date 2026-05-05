import { Navbar } from '@/components/ui/layout'
import React from 'react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: { default: '', absolute: '', template: 'لوحة التحكم | %s' },
}
function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div className="bg-background min-h-screen">
      <Navbar />
      {children}
    </div>
  )
}

export default DashboardLayout
