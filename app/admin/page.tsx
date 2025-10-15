import Link from "next/link"

export default function AdminIndex() {
  return (
    <div className="space-y-4">
      <h3 className="text-xl font-semibold">Welcome to HouseCafe Admin</h3>
      <p className="text-sm text-muted-foreground">
        Choose a section from the left sidebar to manage data via external APIs.
      </p>
      <ul className="list-disc pl-6 text-sm">
        <li>
          <Link href="/admin/kopi" className="underline text-blue-600">
            Kopi / NonKopi (projek5)
          </Link>
        </li>
        <li>
          <Link href="/admin/bookings" className="underline text-blue-600">
            Bookings (Tripnesia)
          </Link>
        </li>
        <li>
          <Link href="/admin/krusit/login" className="underline text-blue-600">
            Krusit Login, then manage Minuman with token
          </Link>
        </li>
      </ul>
    </div>
  )
}
