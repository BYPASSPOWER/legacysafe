import type { Metadata } from "next"
import "./globals.css"
import Sidebar from "./components/Sidebar"

export const metadata: Metadata = {
  title: "LegacySafe",
  description: "Secure Digital Estate Platform",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen bg-gray-100">
          <Sidebar />

          <main className="ml-64">
            {children}
          </main>
        </div>
      </body>
    </html>
  )
}
