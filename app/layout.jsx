import { IBM_Plex_Mono, IBM_Plex_Sans, Oswald } from 'next/font/google'
import './globals.css'

const displayFont = Oswald({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['500', '700'],
})

const bodyFont = IBM_Plex_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['400', '500', '600', '700'],
})

const monoFont = IBM_Plex_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  weight: ['400', '500', '600'],
})

export const metadata = {
  title: 'How Our Custom LightRAG System Works',
  description:
    'A visual explainer for LightRAG and the custom Westbury deployment: HPC build phase, PC query phase, scientific chunking, and graph-guided retrieval.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${displayFont.variable} ${bodyFont.variable} ${monoFont.variable}`}>
        {children}
      </body>
    </html>
  )
}
