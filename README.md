# Tarun Fitness website (prototype)

A one-page site for Tarun Fitness, 51/A Sarkar Lane, Simla, Kolkata. Built by a member as a prototype to show the gym's owner. Astro, static output, deployed to GitHub Pages.

## Run it

```
npm install
npm run dev
```

## Fill in the real details

Everything the page says about the gym is in `src/data/gym.ts`:

- `phone`: the gym's number with country code, digits only (for example `919812345678`). Once set, the buttons become "WhatsApp us" and "Call the gym".
- `fees`: set each `price` (for example `'₹800'`).
- `hours` and `hoursConfirmed`: change the hours if needed and set `hoursConfirmed: true`.

Photos go in `src/assets/photos/` (see the README there). The footer's "Note for the owner" lists whatever is still missing and disappears when nothing is.

Search engines may list the page. To hide it from them while it is a prototype, set `showInSearch` to `false` in `src/data/gym.ts`.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages.
