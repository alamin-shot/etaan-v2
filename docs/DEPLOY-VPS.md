# Running the website on our own server (VPS)

**For:** whoever sets up the server. The website and the backend run on the same machine, with nginx in front. The owner confirmed the VPS on 2026-12-22 (D-304). The server needs Node 26.14.0 or newer.

## 1. Settings of the website

Put these in `.env.production.local` on the server, never in Git. `.env.example` explains each one.

```bash
APP_ENV=production            # switches the safety checks on
MOCK_BACKEND=false
BACKEND_API_URL=http://127.0.0.1:4600/api
SHOP_HOST=<your domain>
NEXT_PUBLIC_SITE_URL=https://<your domain>
STOREFRONT_API_KEY=<same as in the backend, a new one for the live site>
OTP_DAILY_BUDGET=<number>     # these four are required even while customers cannot sign in
OTP_GLOBAL_PER_HOUR=<number>
OTP_EMAIL_DAILY_BUDGET=<number>
OTP_EMAIL_GLOBAL_PER_HOUR=<number>
```

With `APP_ENV=production` the website refuses to start if one of these is missing or if the sample data is on. Leave `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` empty: the website then counts its rate limits in its own memory (section 3). Leave `MEDIA_PUBLIC_ORIGIN` and `MEDIA_UPLOAD_ORIGIN` empty.

## 2. Order of starting

1. Start the backend. The build reads its pages from it.
2. `npm ci`, then `npm run build`.
3. `npx next start --port 3000`, kept running by a service such as systemd.

After changing `NEXT_PUBLIC_SITE_URL`, build again: it is part of the build. If it says `https` but the site is opened over `http`, the bag is lost.

## 3. Always one process

The website must run as **one single process**. It counts its rate limits (sign-in tries, orders, searches) in its own memory, so two processes would each allow the full number.

- **systemd:** one service, started once.
- **PM2:** fork mode with one instance, never cluster mode:

```js
// ecosystem.config.js
module.exports = {
  apps: [
    {
      name: "website",
      script: "node_modules/next/dist/bin/next",
      args: "start --port 3000",
      exec_mode: "fork", // never "cluster"
      instances: 1,
    },
  ],
};
```

- Don't start a second copy on another port or in a second container.
- At start the website looks for a second process on this machine and for cluster mode. If it finds one, the log says `more_than_one_process`. It cannot see other machines or containers.
- A restart sets the counters back to zero. The backend's limit of orders per phone is not affected.
- If the website ever needs more than one process, set the two Upstash variables first.

## 4. nginx

```nginx
location / {
  proxy_pass http://127.0.0.1:3000;
  proxy_set_header Host $host;                      # without it every button that saves is refused
  proxy_set_header X-Forwarded-Proto $scheme;
  proxy_set_header X-Forwarded-For $remote_addr;    # replace, never add: visitors can fake it
  client_max_body_size 5m;                          # staff photos
}
```

- Close ports 3000 and 4600 to the outside.
- With Cloudflare in front, restore the visitor's address first (`real_ip_header`).

## 5. What is different from Vercel

| Protection | On Vercel | On a VPS |
|---|---|---|
| Invisible bot check (BotID) | on | **off**, it only exists there |
| Our rate limits | with Upstash | in the website's own memory (one process) |
| Order limit per phone | backend | backend |

## 6. Test after the first start

- [ ] An unknown address shows "Page not found" with status 404, not 500
- [ ] Add to bag, reload: the bag is still there
- [ ] Order as a guest, then track the order
- [ ] Staff sign-in, a product change, a photo upload
- [ ] Staff sign-in asks for the 6-digit code (`STAFF_TWO_STEP=true` in the backend, or the line left out)
- [ ] `/demo/mailbox` gives 404
- [ ] The log has no `more_than_one_process`

Tested on 2026-12-22 with requests like nginx sends them (section 4 headers), not with a real nginx.
