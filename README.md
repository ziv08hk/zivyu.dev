# zivyu.dev

Hi, I'm Ziv. This is the code behind my personal site,
[zivyu.dev](https://zivyu.dev). It's where I keep my profile, the ways to
reach me, and free tutorials on building software. The first one is about
how I vibe code without making a mess.

A quick heads-up: this repo is a partial copy of the site that I update now
and then. It might not match what's live exactly, some files may be missing,
and it may be a little behind.

## What's here

It's just HTML, CSS and a bit of JavaScript. No framework, no build step,
nothing to install.

| Page | File | What's on it |
| --- | --- | --- |
| `/` | `index.html` | Who I am, what I care about, what I'm working on now |
| `/profile` | `pages/profile/index.html` | About me, work, languages, education |
| `/contact` | `pages/contact/index.html` | How to get in touch |
| `/links` | `pages/links/index.html` | All my accounts in one place |
| `/tutorial` | `tutorial/index.html` | Where the tutorials live |
| `/tutorial/vibe-coding` | `tutorial/vibe-coding/index.html` | The vibe coding pack: where to start and the module list |
| `/tutorial/vibe-coding/<module>` | `tutorial/vibe-coding/<module>/index.html` | One page for each of the 7 modules |
| `/privacy`, `/cookies` | `pages/privacy/index.html`, `pages/cookies/index.html` | Privacy and cookie policies |
| anything else | `404.html` | Page not found |

## Running it locally

From this folder, with [Node.js](https://nodejs.org) installed:

```sh
npx wrangler pages dev .
```

Then open the address it prints. This is Cloudflare's own preview tool. A
plain file server won't do, because the pages in `pages/` get their addresses
from `_redirects`: `pages/privacy/index.html` is shown at `/privacy/`.

## How it fits together

- `static/style.css` has the shared styles and the home page, and
  `static/pages.css` has every other page.
- `static/script.js` runs the small touches shared by the pages and sends the
  newsletter sign-up form.
- `static/tutorial.js` handles the "finished" ticks and the other tutorial extras.
  Those ticks are only saved in your own browser.
- `static/fonts/` holds the fonts. I host them myself so the site doesn't call out
  to a font service.
- `robots.txt` and `sitemap.xml` are for search engines.
- `.well-known/security.txt` says how to report a security issue
  (RFC 9116).
- `_redirects` and `_headers` are for Cloudflare Pages, which hosts the
  site. The first sets up a few short links. The second adds security
  headers, including a Content-Security-Policy that only lets the site load
  its own files. The sign-up form is the one thing that can send something
  out, to [Kit](https://kit.com), which sends my newsletter.

The site has no analytics and no cookie banner. The only thing it saves is
your finished chapters, when you tick them, and that stays in your browser.
The newsletter is separate, and the [privacy policy](https://zivyu.dev/privacy/)
says what it records.

## Credits

- Fonts: Young Serif, Figtree and Caveat, under the SIL Open Font License
  (a `LICENSE` file sits next to each font in `static/fonts/`).
- The GitHub mark on the links page comes from
  [Simple Icons](https://simpleicons.org) (CC0). GitHub is a trademark of
  GitHub, Inc.

## Licence

The code is under the MIT licence, in `LICENSE`. My photos, my logo and my
writing aren't part of it, so please ask me before you reuse them. The
third-party assets above keep their own licences.
