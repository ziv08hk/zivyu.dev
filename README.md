# zivyu.dev

Hi, I'm Ziv. This is the code behind my profile,
[zivyu.dev](https://zivyu.dev): my projects, the programming languages I use,
my education and how to reach me.

It's just HTML, CSS and a bit of JavaScript. No framework, no build step,
nothing to install.

| Address | File |
| --- | --- |
| `/` | `index.html` |
| `/privacy`, `/cookies` | `pages/privacy/index.html`, `pages/cookies/index.html` |
| anything else | `404.html` |

`static/` holds the styles, the script for the light mode switch, the photo and
the fonts. I host the fonts myself so the site doesn't call out to a font
service.

## Running it locally

From this folder, with [Node.js](https://nodejs.org) installed:

```sh
npx wrangler pages dev .
```

Then open the address it prints. This is Cloudflare's own preview tool. A
plain file server won't do, because the two policies get their addresses from
`_redirects`, which also sends addresses from an earlier version of the site
to the profile. `_headers` adds the security headers.

The site has no analytics and no cookie banner. The only thing it saves is
light mode, if you switch to it, and that stays in your browser.

## Licence

The code is under the MIT licence, in `LICENSE`. My photo, my logo and my
writing aren't part of it, so please ask me before you reuse them. The fonts,
IBM Plex Sans and IBM Plex Mono, are under the SIL Open Font License, in
`static/fonts/ibm-plex/LICENSE`.
