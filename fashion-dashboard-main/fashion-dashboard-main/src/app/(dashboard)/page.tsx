import { Metadata } from 'next'
import { redirect } from 'next/navigation'
export const metadata: Metadata = {
  title: 'الأقسام',
}
function HomePage() {
  redirect('/catalogs')
}

export default HomePage
