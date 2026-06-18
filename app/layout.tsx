import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Hryvnia — A Numismatic Field Guide',
  description: 'A field guide to the banknotes of Ukraine — the art, history and security of the hryvnia, plate by plate.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
