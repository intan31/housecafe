import Link from "next/link"
import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh flex bg-(--background) text-(--foreground)">
      <aside
        className={cn("w-64 shrink-0 border-r", "bg-blue-600 text-white border-blue-700", "flex flex-col")}
        aria-label="Admin sidebar navigation"
      >
        <div className="px-4 py-4 border-b border-blue-700">
          <h1 className="text-lg font-semibold tracking-wide">HouseCafe Admin</h1>
          <p className="text-blue-100 text-sm">API Dashboard</p>
        </div>
        <nav className="flex-1 overflow-y-auto">
          <ul className="py-2 text-sm">
            <li>
              <Link
                className="block px-4 py-2 hover:bg-blue-500 focus:bg-blue-500 focus:outline-none"
                href="/admin/kopi"
              >
                Menu: Kopi/NonKopi (projek5)
              </Link>
            </li>
            <li>
              <Link
                className="block px-4 py-2 hover:bg-blue-500 focus:bg-blue-500 focus:outline-none"
                href="/admin/bookings"
              >
                Bookings (Tripnesia)
              </Link>
            </li>
            <li className="mt-2 px-4 text-blue-100 uppercase tracking-wide text-xs">Krusit (token)</li>
            <li>
              <Link
                className="block px-4 py-2 hover:bg-blue-500 focus:bg-blue-500 focus:outline-none"
                href="/admin/krusit/login"
              >
                Krusit Login
              </Link>
            </li>
            <li>
              <Link
                className="block px-4 py-2 hover:bg-blue-500 focus:bg-blue-500 focus:outline-none"
                href="/admin/krusit/minuman"
              >
                Krusit Minuman
              </Link>
            </li>
          </ul>
        </nav>
        <div className="px-4 py-3 border-t border-blue-700 text-xs text-blue-100">
          <p>Some endpoints require token after login.</p>
        </div>
      </aside>
      <main className="flex-1 min-w-0">
        <header className="px-4 md:px-6 py-4 border-b">
          <h2 className="text-base md:text-lg font-semibold text-balance">Admin API Manager</h2>
        </header>
        <section className="p-4 md:p-6">{children}</section>
      </main>
    </div>
  )
}
