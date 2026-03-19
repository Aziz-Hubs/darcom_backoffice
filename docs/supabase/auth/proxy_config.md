# Supabase Auth Proxy

We use a root `proxy.ts` file to manage authentication sessions across all project routes. This follows the new Next.js convention (replacing `middleware.ts`).

## How it Works

The `proxy.ts` file intercepts requests and calls `updateSession` from `@/supabase/proxy`.

1.  **Session Refresh**: It refreshes the Supabase auth session on every request if needed.
2.  **Protected Routes**: It currently enforces authentication for all routes except `/login` and `/auth`.
3.  **Cookies Handling**: It ensures that Supabase session cookies are correctly set and passed between the client and server.

## Proxy Configuration

The `proxy.ts` is configured with a matcher to exclude static assets from the middleware check for performance optimization.

```typescript
export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
```

> [!CAUTION]
> If you make changes to either `proxy.ts` or `supabase/proxy.ts`, ensure that you maintain the correct cookie setting logic as per the Supabase SSR documentation to avoid session desync issues.
