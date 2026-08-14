# Contributing / Contribuir

Thanks for helping make Verneda Family Hikes more useful. Contributions are welcome in English or Spanish.

This project is a bilingual, family-friendly guide to hikes and activities around Val d’Aran. Please keep advice practical, cautious and easy for families to understand.

## Local setup

```bash
npm ci
npm run dev
```

Before submitting a change, run:

```bash
npm test
npm run lint
npm run build
```

## Content and interface

- Spanish is the product’s default language. Add a complete English equivalent for every new or changed piece of user-facing copy.
- Keep mobile layouts usable at both 320×568 and 390×844.
- Keep changes focused and avoid unrelated design or content rewrites.
- Never describe mountain conditions as guaranteed safe. Weather, access, parking, lifts, taxis and trail conditions can change quickly.
- Route or place corrections must cite a current, preferably official source and include the date it was checked.

## Images, routes and attribution

- Use only original media or material with a clear, compatible licence.
- Update the existing provenance and source documentation whenever an asset or attributed fact changes.
- Do not copy images or route content merely because it appears on Wikiloc, Komoot, AllTrails or another website.
- The software is licensed under MIT. Original project text and illustrations are licensed under CC BY 4.0. Third-party material keeps its own licence and attribution requirements.

## Security and privacy

Never commit secrets, credentials, `.env` files, deployment configuration or sensitive personal information. Please follow [SECURITY.md](SECURITY.md) for security reports instead of opening a public issue.
