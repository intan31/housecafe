import { cookies } from "next/headers"

type TargetKey =
  | "projek5_kopi"
  | "projek5_nonkopi"
  | "tripnesia_bookings"
  | "krusit_login"
  | "krusit_minuman"
  | "krusit_makanan"

const REGISTRY: Record<TargetKey, { base: string; requiresToken?: boolean; tokenCookie?: string }> = {
  projek5_kopi: { base: "https://projek5-production.up.railway.app/api/kopi" },
  projek5_nonkopi: { base: "https://projek5-production.up.railway.app/api/nonkopi" },
  tripnesia_bookings: { base: "https://tripnesia-vm51.vercel.app/api/bookings" },
  krusit_login: { base: "https://projekkelompok4-production-3d9b.up.railway.app/api/login" },
  krusit_minuman: {
    base: "https://projekkelompok4-production-3d9b.up.railway.app/api/minuman",
    requiresToken: true,
    tokenCookie: "krusit_token",
  },
  krusit_makanan: {
    base: "https://projekkelompok4-production-3d9b.up.railway.app/api/makanan",
    requiresToken: true,
    tokenCookie: "krusit_token",
  },
}

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}))
    const {
      target,
      method = "GET",
      id,
      query,
      payload,
    } = body as {
      target: TargetKey
      method?: "GET" | "POST" | "PUT" | "DELETE"
      id?: string | number
      query?: Record<string, string | number | boolean | null | undefined>
      payload?: unknown
    }

    if (!target || !(target in REGISTRY)) {
      return Response.json({ error: "Unknown or missing target" }, { status: 400 })
    }

    const cfg = REGISTRY[target]
    let url = cfg.base

    // path id
    if (id !== undefined && id !== null && id !== "") {
      url += `/${id}`
    }

    // query params
    const usp = new URLSearchParams()
    if (query) {
      for (const [k, v] of Object.entries(query)) {
        if (v !== undefined && v !== null) usp.set(k, String(v))
      }
    }
    if ([...usp.keys()].length > 0) {
      url += `?${usp.toString()}`
    }

    const headers: Record<string, string> = {
      Accept: "application/json",
    }
    // JSON payload
    const hasBody = method === "POST" || method === "PUT" || method === "DELETE"
    let fetchBody: BodyInit | undefined
    if (hasBody && payload !== undefined) {
      headers["Content-Type"] = "application/json"
      fetchBody = JSON.stringify(payload)
    }

    // add token if needed
    if (cfg.requiresToken && cfg.tokenCookie) {
      const tok = cookies().get(cfg.tokenCookie)?.value
      if (tok) headers["Authorization"] = `Bearer ${tok}`
    }

    const res = await fetch(url, {
      method,
      headers,
      body: fetchBody,
      // Disable caching to always reflect latest results
      cache: "no-store",
    })

    let data: any = null
    const text = await res.text()
    try {
      data = text ? JSON.parse(text) : null
    } catch {
      data = text
    }

    // Special-case: when logging in to Krusit, store token in HttpOnly cookie if present
    if (target === "krusit_login" && res.ok && data) {
      // Heuristic: token could be data.token or data.access_token
      const token = (data?.token || data?.access_token) as string | undefined
      if (token) {
        const setCookie = [
          `krusit_token=${encodeURIComponent(token)}`,
          "Path=/",
          "HttpOnly",
          "SameSite=Lax",
          // remove Secure in local dev if needed; Vercel is HTTPS so Secure is fine.
          "Secure",
          "Max-Age=86400",
        ].join("; ")
        return new Response(JSON.stringify(data), {
          status: res.status,
          headers: {
            "Content-Type": "application/json",
            "Set-Cookie": setCookie,
          },
        })
      }
    }

    return new Response(typeof data === "string" ? data : JSON.stringify(data), {
      status: res.status,
      headers: { "Content-Type": "application/json" },
    })
  } catch (err: any) {
    return Response.json({ error: err?.message ?? "Proxy error" }, { status: 500 })
  }
}
