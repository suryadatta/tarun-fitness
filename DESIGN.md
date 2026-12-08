# Design

The look the user chose: the standard dark gym site, done carefully. Recorded from the built page.

## Colour

| Role | Value | Used for |
|---|---|---|
| Ground | `#0e0e0f` | Page background |
| Surface | `#17171a` | Photo slots, map frame |
| Line | `#2c2c31` | Hairline dividers and ghost-button borders |
| Text | `#f4f4f1` | Headings and primary copy |
| Muted | `#a9a9af` | Secondary copy, placeholders |
| Red | `#e11d2a` (hover `#b9131f`) | Primary buttons, "Today" tag, plate ring, map pin |
| Open | `#35c36b` | The open-now dot only |

One accent. Red marks what to press and what is current; nothing else is coloured.

## Type

- Display: Anton, uppercase, line-height about 0.95. Headline up to 6rem, section headings up to 4rem.
- Body: Hind Siliguri 400/500/600 at 17px, line-height 1.6. It also sets the Bengali name.
- Both fonts are self-hosted through Fontsource.

## Layout

- One page: hero, three statements, timings, fees, find us, photos, close.
- Content sits in rows separated by hairlines. No cards around content; dashed boxes are reserved for things the owner still has to supply.
- Two-column split from 56rem up; single column below.
- Phones get a fixed bottom action bar once the hero buttons scroll away.

## Components

- Buttons: square corners, Anton caps. Primary is solid red; secondary is a hairline outline.
- Status line: dot plus text, updated on India time ("Open now, until 11 pm").
- Timings table: today's row is highlighted and tagged.
- Placeholders: dashed outline, muted text ("Price to be added", "Photo to be added", "owner to confirm").
- Hero art: a drawn iron plate until `src/assets/photos/hero.jpg` exists, then the photo under a left-to-right dark gradient.

## Motion

The plate rolls in once on load. Buttons and the action bar ease with `cubic-bezier(0.16, 1, 0.3, 1)`. All of it is off under reduced motion.
