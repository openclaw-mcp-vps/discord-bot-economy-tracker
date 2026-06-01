import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Discord Bot Economy Tracker',
  description: 'Track Discord server member economic activity — virtual currency, trading, and analytics for gaming communities.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="ff2ef81c-636f-4947-b5c0-a3d7c88b9143"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
