# Deploy

## Current state

- Vercel project: `if-10-was-11` in team `omarzainatschool-7280s-projects`.
- Production URL: https://if-10-was-11.vercel.app
- GitHub repo: https://github.com/ozain612/if-10-was-11
- Vercel connected the GitHub repository automatically during the first deploy, so future pushes to `main` auto-deploy.
- Custom domain `if10was11.com` is deliberately deferred.

## Redeploy manually

```sh
vercel whoami
vercel --prod --yes
```

If deploying from a folder whose name is not a valid Vercel project name, run the first deploy with an explicit project name:

```sh
vercel --prod --yes --name if-10-was-11
```

The site is static: no build command and output directory is the repository root (`vercel.json`).

## Change the live URL

`og:url`, `og:image`, `twitter:image` and `README.md` contain the real absolute URL. If the project name changes, replace all occurrences of `https://if-10-was-11.vercel.app` with the new production URL, regenerate the page, commit and redeploy:

```sh
node tools/make-page.js
npm test
git add -A
git commit -m "Update production URL"
git push origin main
vercel --prod --yes
```

## GitHub first-time setup fallback

The repo was created with:

```sh
gh repo create if-10-was-11 --public --source=. --remote=origin --push
```

Push after each milestone with `git push origin main`.
