import Navbar from './Navbar'
import Footer from './Footer'
import type { ReactNode } from 'react'

interface Props {
  children: ReactNode
}

export default function PageShell({ children }: Props) {
  return (
    <div className="paper-bg min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  )
}
