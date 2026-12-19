import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import './globals.css'

const body = localFont({
  src: '../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2',
  variable: '--font-body',
  weight: '200 800',
  display: 'swap',
})
const display = localFont({
  src: '../node_modules/@fontsource/shippori-mincho/files/shippori-mincho-latin-500-normal.woff2',
  variable: '--font-display',
  weight: '500',
  display: 'swap',
})
const title = 'Pratham Singh Bisht | Software Development Engineer'
const description =
  'Explore seven software projects by Pratham Singh Bisht, including QuantLab for strategy backtesting, FraudAtlas for risk analysis and RevivePay for payment recovery.'
const host =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL)
export const metadata: Metadata = {
  ...(host ? { metadataBase: new URL(host), alternates: { canonical: '/' } } : {}),
  title,
  description,
  authors: [{ name: 'Pratham Singh Bisht' }],
  openGraph: {
    type: 'website',
    title,
    description,
    images: host
      ? [{ url: new URL('/social.jpg', host), width: 1200, height: 630, alt: title }]
      : undefined,
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: host ? [new URL('/social.jpg', host)] : undefined,
  },
  icons: { icon: '/crest.svg' },
}
export const viewport: Viewport = { themeColor: '#101013' }
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={body.variable + ' ' + display.variable}>
      {!host && (
        <head>
          <meta property="og:image" content="/social.jpg" />
          <meta property="og:image:alt" content={title} />
          <meta name="twitter:image" content="/social.jpg" />
        </head>
      )}
      <body>{children}</body>
    </html>
  )
}
