# Supabase Error Guide

This guide provides a comprehensive reference for common error codes and handling strategies when working with Supabase services.

## 🔐 Authentication (Auth)

Supabase Auth returns `AuthApiError` for server-side issues and `CustomAuthError` for client-side state issues.

### Common Auth Error Codes

| Error Code | HTTP Status | Description | Recommended Action |
| :--- | :---: | :--- | :--- |
| `invalid_credentials` | 400 | Login credentials or grant type not recognized. | Check email/password or OAuth provider configuration. |
| `email_exists` | 422 | Email address already exists in the system. | Ask the user to sign in instead or use a different email. |
| `otp_expired` | 400 | The OTP (magic link or code) has expired. | Request a new OTP/magic link. |
| `user_not_found` | 404 | User not found in the identity provider. | Verify the user exists or ask them to sign up. |
| `over_email_send_rate_limit` | 429 | Too many emails sent to this address. | Wait a few minutes before retrying. Use custom SMTP to avoid limits. |
| `bad_jwt` | 401 | The provided JWT is invalid or malformed. | Ensure the user is properly signed in and the token hasn't been tampered with. |
| `refresh_token_not_found` | 404 | The session/refresh token is no longer valid. | Ask the user to sign in again to obtain a new session. |
| `insufficient_aal` | 403 | Higher Authenticator Assurance Level required (MFA). | Prompt the user to complete an MFA challenge. |

### Handling Auth Errors in SDK
```typescript
const { data, error } = await supabase.auth.signInWithPassword({ ... })

if (error) {
  if (error.code === 'invalid_credentials') {
    // Handle invalid credentials
  } else if (error.status === 429) {
    // Handle rate limit
  }
}
```

---

## 📊 PostgREST & Database

PostgREST maps Postgres error codes to JSON responses. Most database errors follow the [Postgres Error Codes](https://www.postgresql.org/docs/current/errcodes-appendix.html) standard.

### Database Level Errors (Postgres)

| Code | Name | Description |
| :--- | :--- | :--- |
| `23505` | `unique_violation` | A row with the same unique key already exists. |
| `42P01` | `undefined_table` | The table or relation does not exist (check schema/search path). |
| `42501` | `insufficient_privilege` | RLS policy is denying access or permissions are missing. |
| `23503` | `foreign_key_violation` | Violates a foreign key constraint. |
| `40001` | `serialization_failure` | Transaction failed due to concurrent updates (retry it). |
| `57014` | `query_canceled` | Statement timeout reached (default is usually 1s for anon/authenticated roles). |

### API Level Errors (PostgREST)

| Code | Description |
| :--- | :--- |
| `PGRST116` | No rows returned (when `.single()` is used but no match found). |
| `PGRST204` | Columns requested in `select` do not exist. |
| `PGRST301` | Authentication required (Auth header missing or invalid). |

---

## 📦 Storage

Storage errors are being transitioned to a new system, but legacy codes are still supported.

| Error Code | Status | Description |
| :--- | :---: | :--- |
| `NoSuchBucket` | 404 | The specified bucket does not exist. |
| `NoSuchKey` | 404 | The file specified was not found. |
| `EntityTooLarge` | 413 | File exceeds the maximum upload size. |
| `AccessDenied` | 403 | RLS policy or bucket privacy settings prevent access. |
| `ResourceAlreadyExists` | 409 | Bucket or file already exists (use `upsert: true`). |
| `DatabaseTimeout` | 544 | Postgres is under heavy load and couldn't process the storage request. |

---

## ⚡ Realtime

Realtime uses specific operational codes for channel and connection issues.

| Error Code | Description |
| :--- | :--- |
| `ChannelRateLimitReached` | Maximum number of channels reached for the project. |
| `ConnectionRateLimitReached` | Project has reached its maximum concurrent connections. |
| `UnauthorizedAccess` | The user does not have permission to join the channel (check RLS). |
| `DatabaseConnectionIssue` | Realtime cannot communicate with the database (check project status). |
| `TopicNameNotSet` | Realtime requires a topic name to broadcast or listen. |

---

## 🛠️ Edge Functions

Edge Functions throw specific error classes when invoked via the SDK.

- **`FunctionsHttpError`**: The function executed but returned a 4xx or 5xx status code.
- **`FunctionsRelayError`**: An issue occurred in the Supabase relay between the client and the function.
- **`FunctionsFetchError`**: The function could not be reached (e.g., DNS or network failure).

### Implementation
```typescript
import { FunctionsHttpError } from '@supabase/supabase-js'

const { data, error } = await supabase.functions.invoke('my-func')

if (error instanceof FunctionsHttpError) {
  const details = await error.context.json()
  console.log('Function Error:', details.error)
}
```

---

## 🔍 Common Troubleshooting

### `42501: permission denied` (RLS)
This is the most common error. It usually means:
1. You haven't enabled RLS on the table.
2. You have enabled RLS but haven't added a policy for the specific operation (SELECT/INSERT/etc.).
3. The user is not authenticated, but the policy requires authentication.

### Statement Timeout (`57014`)
Queries on the free tier or with complex joins might hit the statement timeout.
- **Fix**: Optimize queries with indexes, or increase the timeout for specific roles using SQL:
  ```sql
  ALTER ROLE authenticated SET statement_timeout = '5s';
  ```

### Connection Limits
If you see "remaining connection slots are reserved," your application is exhausting Postgres connections.
- **Fix**: Use the Supabase connection pooler (port 6543) or Supavisor instead of direct connections.
