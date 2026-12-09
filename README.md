# WOLO website

Website of WOLO, an engineering firm in Tunis, in French, English and Italian. It is built with Next.js (App Router) and exported as a static site. All content lives in TypeScript files under `src/data` and `src/i18n/dictionaries`.

## Development

```bash
npm install
npm run dev        # http://localhost:3000 (opens the page in your browser's language)
npm run lint
```

After adding or replacing images in `public/images`, run `python scripts/build-image-manifest.py`.

In development the contact form cannot send, because PHP does not run there. It shows the "write to us by e-mail" message instead.

## Building

```bash
npm run build      # writes the whole site to out/
npm run preview    # serves out/ at http://localhost:4173, the way the hosting will
```

`npm run build` runs three steps:

1. `next build`, which prerenders every page in every language to HTML files in `out/`.
2. `scripts/fix-segment-files.mjs`, which works around a Next.js bug in builds made on Windows. On Linux and macOS it does nothing.
3. `scripts/optimize-images.mjs`, which writes WebP copies of every image at the sizes listed in `src/lib/image-widths.ts`. They go to `out/_img`, and pages load them through `src/lib/image-loader.ts`.

   The copies are cached in `node_modules/.cache/wolo-images`, so only new or changed images are processed again.

The public address used in canonical URLs and the sitemap comes from `NEXT_PUBLIC_SITE_URL` and defaults to `https://wolo.tn`. Set it in `.env.local` before building if you build for another domain.

## Deployment (OVH shared hosting, SFTP)

The hosting only needs Apache and PHP 7.4 or later. Apache is configured by `out/.htaccess`, a copy of `public/.htaccess`. It handles:

- HTTPS, and removing `www`;
- choosing the language of the home page: first the language saved by the switcher, then the browser's languages, then French;
- 301 redirects from the pages of the previous site;
- clean URLs: `/fr/projects` serves `fr/projects.html`;
- the 404 page, security headers and browser caching.

The contact form posts to `out/api/contact.php`.

### First deployment

1. **Back up the current site.** Download the whole `www` folder over SFTP.
2. **Empty `www`, except the `.well-known` folder.** The SSL certificate uses `.well-known`. Delete the old pages and folders (`index.html`, `BIM.html`, `urban-planning.html`, `css/`, `js/`, `projets/`, `cgi-bin/`, `test.php`, `.env.example`, `.htaccess`, and so on). The new `.htaccess` redirects the old page addresses to their new pages.
   - Do not touch the SFTP home folder above `www`. Its `.ovhconfig` selects PHP 8.4, which the contact form uses.
   - The `.htaccess` in that home folder (`SetEnv PHP_VER 5_3`) is a leftover from older OVH offers. `.ovhconfig` overrides it, so you can leave it.
3. **Build:** run `npm run build`.
4. **Upload the contents of `out/` into `www/`.** Upload what is inside `out/`, not the `out` folder itself.
   - In FileZilla, turn on *Server > Force showing hidden files*, so that `.htaccess` is uploaded too.
   - Upload with the transfer type set to binary (FileZilla's default, *Auto*, is fine).
5. **Set up the contact form.**
   - Copy `deploy/contact.config.example.php` to `contact.config.php` and fill it in. Without the file, messages go to administration@wolo.tn through PHP `mail()`, sent from noreply@wolo.tn.
   - Upload it one level above `www`, to the SFTP home folder, so it is never part of the published site.
   - For better delivery, fill in the `smtp` block with an e-mail account on the domain.

### Later deployments

Run `npm run build`, then upload `out/` again, overwriting the existing files. To remove pages that no longer exist, delete everything in `www` except `.well-known` before uploading. `contact.config.php` sits outside `www`, so it is not affected.

From a terminal with `lftp`, this one command mirrors `out/` and removes stale files:

```bash
lftp -u USER sftp://ssh.cluster0XX.hosting.ovh.net -e "mirror -R --delete --exclude .well-known/ out/ www/; quit"
```

### Checks after deploying

- `http://wolo.tn` redirects to `https://wolo.tn/fr`, or to `/en` or `/it` depending on the browser's languages.
- `https://wolo.tn/BIM.html` redirects to `/fr/services/modelisation-bim`.
- `https://wolo.tn/en/does-not-exist` shows the English 404 page.
- The language switcher keeps you on the same page.
- A test message from `/fr/contact` arrives, with an attached CV.
- `https://wolo.tn/sitemap.xml` loads. Submit it in Google Search Console.

Once HTTPS is confirmed on `wolo.tn` and its subdomains, you can turn on HSTS. The line is in `public/.htaccess`, commented out.

## Project layout

| Path | Contents |
| --- | --- |
| `src/app/[lang]/` | Pages, one set per language |
| `src/app/(root)/` | `/`, which picks the language when `.htaccess` is not available |
| `src/app/global-not-found.tsx` | The 404 page (`out/404.html`), in the three languages |
| `src/data/` | Services, projects, figures, countries, company details |
| `src/i18n/` | Languages and interface text |
| `src/lib/routes.ts` | Every internal URL, including translated slugs |
| `public/.htaccess` | Apache rules for the hosting |
| `public/api/contact.php` | Contact form handler. Its rules match `src/lib/contact-schema.ts`: change both together |
| `deploy/` | Settings templates that are not published |
