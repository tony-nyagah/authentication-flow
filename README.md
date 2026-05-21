# Authentication Flow

A full email + password authentication flow built with **Nuxt 4**, **Supabase**, and **Tailwind CSS** (neobrutalist design).

## Features

- Sign up, sign in, sign out
- Forgot password & reset password via email link
- Protected routes — unauthenticated users are redirected to `/login`
- Session persisted across page reloads via Supabase cookies

## Stack

| Layer | Technology |
|---|---|
| Framework | Nuxt 4 |
| Auth & DB | Supabase |
| Styling | Tailwind CSS |
| State | Pinia + `@nuxtjs/supabase` composables |

## Auth Flow

```mermaid
flowchart TD
    A([Visitor]) --> B{Has session?}
    B -- Yes --> C[/Dashboard/]
    B -- No --> D[/Login/]

    D -- "New user" --> E[/Register/]
    E -- "signUp() → session active" --> C
    E -- "signUp() → session null" --> F[/"Check your email"\nconfirmation state/]

    D -- "signInWithPassword()" --> C
    D -- "Forgot password?" --> G[/Forgot Password/]

    G -- "resetPasswordForEmail()" --> H[/"Check your email"\nsuccess state/]

    H -- "User clicks email link" --> I[/Confirm?code=xxx&type=recovery/]
    F -- "User clicks email link" --> J[/Confirm?code=xxx/]

    I -- "exchangeCodeForSession()\ntype=recovery" --> K[/Reset Password/]
    J -- "exchangeCodeForSession()" --> C

    K -- "updateUser()\n+ signOut()" --> D

    C -- "signOut()" --> D
```

## Pages

| Route | Access | Description |
|---|---|---|
| `/` | 🔒 Protected | Dashboard — user info and sign out |
| `/login` | Public | Sign in with email + password |
| `/register` | Public | Create a new account |
| `/forgot-password` | Public | Request a password reset email |
| `/confirm` | Public | Supabase callback — exchanges PKCE code for session |
| `/reset-password` | Public | Set a new password (requires active recovery session) |

## Setup

**1. Install dependencies**
```bash
bun install
```

**2. Configure environment**
```bash
cp .env.example .env
```
Fill in your values from **Supabase Dashboard → Project Settings → API**:
```
SUPABASE_URL=https://your-project-ref.supabase.co
SUPABASE_KEY=your-anon-public-key
```

**3. Configure Supabase redirect URLs**

In **Supabase Dashboard → Authentication → URL Configuration**, add the following to the allowed redirect URLs:
```
http://localhost:3000/confirm
https://your-production-domain.com/confirm
```

**4. Run the dev server**
```bash
bun run dev
```

## Project Structure

```
app/
└── pages/
    ├── index.vue           # Protected dashboard
    ├── login.vue           # Sign in
    ├── register.vue        # Sign up
    ├── confirm.vue         # Auth callback (PKCE code exchange)
    ├── forgot-password.vue # Request password reset
    └── reset-password.vue  # Set new password
```
