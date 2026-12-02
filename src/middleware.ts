import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

/**
 * Fail-closed gate for /admin/* routes (including /admin/passports).
 * Set ADMIN_PASSCODE in Vercel environment variables; if unset, admin is locked.
 */
export function middleware(request: NextRequest) {
  const expected = process.env.ADMIN_PASSCODE
  if (!expected) {
    return new NextResponse("Admin locked: set ADMIN_PASSCODE in environment.", {
      status: 503,
      headers: { "X-Robots-Tag": "noindex, nofollow" },
    })
  }

  const auth = request.headers.get("authorization")
  if (auth?.startsWith("Basic ")) {
    try {
      const decoded = atob(auth.slice(6))
      const colon = decoded.indexOf(":")
      const password = colon >= 0 ? decoded.slice(colon + 1) : ""
      if (password === expected) {
        return NextResponse.next()
      }
    } catch {
      // Malformed header falls through to 401.
    }
  }

  return new NextResponse("Authentication required", {
    status: 401,
    headers: {
      "WWW-Authenticate": 'Basic realm="Ochre Admin"',
      "X-Robots-Tag": "noindex, nofollow",
    },
  })
}

export const config = {
  matcher: ["/admin/:path*"],
}
