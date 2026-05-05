import { Metadata } from 'next'
import dynamic from 'next/dynamic'
import { Suspense } from 'react'

const CatalogsPageContent = dynamic(() => import('@/components/pages/catalogs'), {
  loading: () => <div className="min-h-[40vh]" aria-hidden />,
  ssr: false,
})
export const metadata: Metadata = {
  title: 'الأقسام',
}
function CatalogsPage() {
  return (
    <Suspense>
      <CatalogsPageContent />
    </Suspense>
  )
}

export default CatalogsPage
