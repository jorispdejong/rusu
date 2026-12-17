# Hosting

## What & why

A built site reaches nobody until a server answers at its address. Both sites live in one repository, and each needs an address of its own.

What each site serves belongs to [website/app.md](../website/app.md) and [docs/site/](../docs/site/README.md).

## Approach

Vercel hosts both sites, each as a project of its own that reads this repository. The project of the website builds from `apps/website` and the one of the docs from `apps/docs`. Both use the install and build commands Vercel finds by itself, which run Turborepo, and need no environment variable.

A push to `main` puts both sites online as they stand in that commit. It does not wait for the check workflow.

The website answers at `https://rusu.app`, where `www.rusu.app` leads, and the docs at `https://docs.rusu.app`. The domain is registered at Namecheap, whose name servers hold the records that point to Vercel.

## Steps

- [x] The two projects and their domains
- [x] `www.rusu.app` leads to `rusu.app`, the address every page names as its own

## Open threads

No open threads yet.
