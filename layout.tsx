// src/app/layout.tsx
import './globals.css'
import { Providers } from '@/components/Providers' // Importa el archivo que acabamos de crear

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className="scroll-smooth">
      <body>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}