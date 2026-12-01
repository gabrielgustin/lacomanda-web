import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = { title: "Página no encontrada · La Comanda" }

// Colores y tipografía se heredan del sitio.
export default function NotFound() {
  return (
    <main style={{ minHeight: "100dvh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16, padding: 24, textAlign: "center" }}>
      <p style={{ fontWeight: 700, opacity: 0.8 }}>La Comanda</p>
      <h1 style={{ fontSize: "1.75rem", fontWeight: 700 }}>Esta página no existe</h1>
      <p>Puede que el enlace esté mal escrito o que la página se haya movido.</p>
      <Link href="/" style={{ border: "2px solid currentColor", borderRadius: 999, padding: "12px 24px", fontWeight: 600 }}>
        Volver al inicio
      </Link>
    </main>
  )
}
