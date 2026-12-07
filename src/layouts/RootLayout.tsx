import { Outlet } from 'react-router-dom'
import { ContactSection } from '../components/layout/ContactSection'
import { SiteHeader } from '../components/layout/SiteHeader'
import { useScrollToHash } from '../hooks/useScrollToHash'

export function RootLayout() {
  useScrollToHash()

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Outlet />
      </main>
      <ContactSection />
    </>
  )
}
