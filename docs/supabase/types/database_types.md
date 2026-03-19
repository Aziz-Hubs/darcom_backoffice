# Supabase Database Types

We provide a consolidated `supabase/types.ts` file for strongly-typed database interactions.

## 🏷️ Using Helper Types

Import common helper types for tables and enums from `@/supabase/types`.

```typescript
import { Tables, Enums } from '@/supabase/types'

// Get the row type of a table
type Profile = Tables<'profiles'>

// Get an enum type
type ActionType = Enums<'appointment_actions'>
```

## 🏗️ Typed Client Integration

The clients provided in `@/supabase/client` and `@/supabase/server` are already typed with the `Database` schema.

```typescript
import { createClient } from '@/supabase/client'

const supabase = createClient()
// 'data' will be typed as Tables<'profiles'>[]
const { data, error } = await supabase.from('profiles').select('*')
```

> [!TIP]
> Use these helper types to build reusable components that are type-safe.
