# Supabase Client Usage

We provide optimized factory functions for creating Supabase clients based on the execution environment.

## 💻 Browser Usage (Client Components)

Use `createClient` from `@/supabase/client` to interact with Supabase in the browser.

```typescript
'use client'

import { createClient } from '@/supabase/client'

export function MyComponent() {
  const supabase = createClient()
  
  const handleLogin = async () => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: '...',
      password: '...'
    })
  }
}
```

## 🖥️ Server Usage (RSC, Actions, Route Handlers)

Use `createClient` from `@/supabase/server` to interact with Supabase on the server. This client automatically handles cookies for session persistence.

```typescript
import { createClient } from '@/supabase/server'

export default async function Page() {
  const supabase = await createClient()
  const { data: profile } = await supabase.from('profiles').select('*').single()
  
  return <div>{profile?.full_name}</div>
}
```

> [!IMPORTANT]
> Because we use the `@supabase/ssr` package, the server-side `createClient` is asynchronous as it needs to await the cookie store.
