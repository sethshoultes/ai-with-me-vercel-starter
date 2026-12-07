# AI With Me starter for Vercel

A small website you deploy to Vercel in one click. It comes with a memory that follows you to every AI app.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fsethshoultes%2Fai-with-me-vercel-starter&project-name=my-site&repository-name=my-site)

## What you get

- **A Next.js site** on Vercel, copied into your own GitHub so you can change it. Start with `app/page.js`.
- **One file that tells AI apps where your memory lives:** `public/.well-known/ai-catalog.json`. It points to AI With Me
  and names no person and no account. It doesn't connect your site to anyone, and it doesn't prove who owns anything.

## Then keep your notes

1. Open [your AI With Me account](https://mcp.ai-with-me.com/account) and sign in with your email. Pick where your notes
   live, like your own private GitHub repository.
2. In your AI app, add a connection with the address `https://mcp.ai-with-me.com`. Sign in with your email and press
   Allow. The Allow screen says who is signed in.

The step-by-step guide is [Build a site on Vercel](https://github.com/sethshoultes/ai-with-me-kb/blob/main/pages/site-on-vercel.md).

## Watching it on Vercel

Vercel shows requests for your pages and for the one catalog file. Your AI apps talk to AI With Me directly, so their
notes never pass through your site. Your connected apps are listed on your AI With Me account page.

## Keeping it current

`npm test` checks the catalog file is the same as the one AI With Me serves. If it ever changes, download it again from
<https://mcp.ai-with-me.com/.well-known/ai-catalog.json> into `public/.well-known/`.

## License

MIT. Your site is yours: change it, keep it, publish it as you like.
