# Login · Register · Reset · Account

## Structure (`/account/login`, one page with three panels toggled by hash)
- **Sign in** (`#login`): email, password, "Forgot your password?", sign in, "Not a member yet? Create account".
- **Reset** (`#recover`): email, submit, cancel.
- **Create account**: first name, last name, **phone (max 12 digits, inline limit message)**, email, password, and a terms + privacy consent line with links.
- **No social sign-in, no OTP.** Email and password only.
- The account area is robots-disallowed, so it wasn't opened.

## Mapping
| Theirs | Ours (Part 3) |
|---|---|
| One page, hash panels | ours: separate routes `/login`, `/register`, `/forgot-password` (noindex) ✔. Better for back/forward and analytics; keep |
| First + last name | ours: single `name`: G-17 |
| Phone at register | ours optional; BD-only validation (D-120 rules) ✔ |
| Terms/privacy consent line | **not in our register contract**: G-17 (needs `acceptedTermsAt`) |
| No OAuth/OTP | ours has more (D-032) ✔ |
