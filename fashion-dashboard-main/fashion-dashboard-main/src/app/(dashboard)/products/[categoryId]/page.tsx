import { Metadata } from 'next'
import dynamic from 'next/dynamic'
import React, { Suspense } from 'react'

const ProductsPageContent = dynamic(() => import('@/components/pages/products'), {
  loading: () => <div className="min-h-[40vh]" aria-hidden />,
  ssr: false,
})

export const metadata: Metadata = {
  title: 'المنتجات',
}
function ProductsPage({ params }: { params: { categoryId: string } }) {
  return (
    <Suspense>
      <ProductsPageContent catalogId={params.categoryId} />
    </Suspense>
  )
}

export default ProductsPage
