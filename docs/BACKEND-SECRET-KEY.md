# Etaan: the secret key, explained

**For:** the backend developer. **From:** the Etaan frontend. **Date:** 2026-12-22.

## In short

The secret key is one long random text that only your server and our Next.js server know. We send it with every call, and you check it. That is how your API knows a call comes from the Etaan shop and not from a stranger.

It is **not** a user password, a JWT, an access token or a payment key. It has nothing to do with signing in.

## Your server already checks it

On 22 December we called your test server without a key:

```
GET https://etaan.206.162.244.25.nip.io/api/time

403 {"error":{"status":403,"code":"FORBIDDEN","message":"Unknown caller."}}
```

Every shop address we tried gave this answer. (You have since moved them from `/api/store` to `/api`; we use the new address.) Look for the text `Unknown caller` in your code: the check is there, and it shows where your server reads the key from. It is the "shared key" (`X-Storefront-Key`, `STOREFRONT_API_KEY`) from point 3 of your first list to us.

## How it works

```
Our Next.js server ── x-storefront-key: <the key> ──> your API
                                                      same key?  yes: answer
                                                                 no:  403
```

## What you need to do

**1. See if your test server already has a key.** Look for `STOREFRONT_API_KEY` in its environment settings. If it has a value, use that one and go to step 4.

**2. If not, make one:**

```
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

This prints 64 random characters. We need at least 32.

**3. Put it in your server's settings** and restart the server:

```
STOREFRONT_API_KEY=<the 64 characters>
```

**4. Test it:**

```
curl -H "x-storefront-key: <the key>" https://etaan.206.162.244.25.nip.io/api/time
```

You should get the time instead of `Unknown caller`.

**5. Send the key to the shop owner through a password manager**, not by chat or email. We put the same value in our own settings.

If your code has no such check yet, compare the header like this:

```js
import { createHash, timingSafeEqual } from "node:crypto";

const hash = (text) => createHash("sha256").update(text).digest();

function isEtaanShop(request) {
  const expected = process.env.STOREFRONT_API_KEY;
  const sent = request.headers["x-storefront-key"];
  if (!expected || typeof sent !== "string") return false;
  return timingSafeEqual(hash(sent), hash(expected));
}
```

## No second secret

Earlier versions of this file described `REVALIDATE_SECRET`, for calls from you to us. You no longer call us, so it is not needed: remove it (`BACKEND-HANDOFF.md`, section 14).

## Safety rules

- Never put a secret in the browser, in Git, in logs or in the API documentation page.
- Use different values for the test server and the live server.
- If a secret leaks, make a new one and change it on both sides.

## Please answer

1. Is the key set on the test server, and have you sent it to the shop owner?
2. The key can't be used in the browser, because everyone could read it there. How should the browser reach you for the bag, checkout, order tracking and admin?
   - **A:** you accept these calls from our website without the key. Then tell us how you recognise a guest's bag and a signed-in staff member (cookie or header).
   - **B:** the browser calls our Next.js server, which adds the key and passes the call on to you. Then our server needs its own address for this. Which address is OK for you, if not `/api`?
3. Will the shop and your API run on the same domain? What are the final addresses?
4. Which calls that change data may we test on your server? Can we have a test staff account?
