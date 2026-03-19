# Supabase Folder Structure

The Supabase configuration in this project is centralized in the root `supabase/` directory to ensure an organized and discoverable structure.

## Directory Contents

- **`supabase/client.ts`**: The factory function for creating the Supabase client in the browser. Use this in client components.
- **`supabase/server.ts`**: The factory function for creating the Supabase client on the server. Use this in Server Components, Server Actions, and Route Handlers.
- **`supabase/proxy.ts`**: Contains the session management logic used by the Next.js proxy.
- **`supabase/types.ts`**: Consolidates and exports database types and helper utilities.
- **`supabase/database/`**: Contains generated and custom database-related files (types, migrations, etc.).

## Convention

We use the `@/supabase/*` alias to import these files throughout the project. 

> [!NOTE]
> All new Supabase-related configuration should be placed in this root directory rather than `lib/`.
