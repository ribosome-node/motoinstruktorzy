# Artur Jeżak | motoinstruktorzy.pl

Strona zawiera kompleksową ofertę profesjonalnych szkoleń motocyklowych i pit bike'owych z informacją o cenach, lokalizacjach, terminach rezerwacji oraz danych kontaktowych instruktora Artura Jeżaka.

Built with [Astro](https://astro.build) via [site-forge](https://github.com/ribosome-node/site-forge).

Live at: https://ribosome-node.github.io/motoinstruktorzy

## Refine via CLI or phone

Send `refine [what to change]` to the agent to update content or styling.

## Add a section

1. Create a new `[name].txt` file in `/content/`
2. Send `refine add section` to the agent
3. The agent will create the component and wire it into the page

## Content files

| File | Section |
|------|---------|
| `content/hero.txt` | Hero / landing |
| `content/about.txt` | About |
| `content/contact.txt` | Contact |

## Custom domain

1. Add a `CNAME` file to the repo root with your domain
2. Point DNS A records to:
   - `185.199.108.153`
   - `185.199.109.153`
   - `185.199.110.153`
   - `185.199.111.153`
3. Wait 24-48h for DNS propagation

## HTTPS

- Automatic for `*.github.io` subdomains
- For custom domains: enable "Enforce HTTPS" in repo Settings → Pages after DNS propagates

## VPS alternative

[Caddy](https://caddyserver.com) is recommended — automatic SSL, zero config:

```bash
caddy file-server --root ./dist --domain yourdomain.com
```
