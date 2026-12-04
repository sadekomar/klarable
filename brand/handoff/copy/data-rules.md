# Sample data rules

Every screen, mockup, chart, PDF, sticker scene and seed file shows sample data.
These rules hold for all of it: the website, decks, product mockups, `packages/database-*`
seed data and test fixtures. They come from the R11 and R12 Egypt judges (30 Nov 2026).

## 1. The work week follows the site's country

Every site has a country, and its week is that country's week. Never one week for all sites.

| Country | Working days | Weekend (rest) | Week grid |
| --- | --- | --- | --- |
| Egypt | Saturday to Thursday | Friday | Sat Sun Mon Tue Wed Thu · Fri rest |
| Saudi Arabia (KSA) | Sunday to Thursday | Friday and Saturday | Sun Mon Tue Wed Thu · Fri Sat rest |
| UAE | Monday to Friday | Saturday and Sunday | Mon Tue Wed Thu Fri · Sat Sun rest |

- Rest days show as an empty, muted column labelled with the day or "Weekend", never a
  filled or green cell, and never "missed".
- Never show a rest-day report as normal. A rare one is an exception and looks like one
  (labelled "Weekend work", not counted toward the week's streak or on-time rate).
- A missed working day is a missed day; a rest day is never "missed".
- A portfolio view with sites in more than one country greys each site's own rest days,
  row by row. Example: on Saturday 28 Nov 2026, Tower B, New Cairo is due; Riyadh office
  fit-out is resting; a Dubai site is resting.
- Sites default to Egypt. A site in KSA or the UAE says so in its name or a country tag
  ("Riyadh office fit-out", "Office fit-out, Dubai Marina").
- Dates must agree with weekdays: 30 Nov 2026 is a Monday; 4 Dec 2026 is a Friday;
  5 Dec 2026 is a Saturday.
- Due times say the days for that country: "6:00 pm, Saturday to Thursday" (Egypt),
  "6:00 pm, Sunday to Thursday" (KSA), "6:00 pm, Monday to Friday" (UAE). Marketing copy
  that speaks to every market says "every working day".
- Day counts on a wall or a programme ("Day 214 of 540") count working days in the
  site's own country.

## 2. No state, army or military projects

- Never show government, army, military, police, ministry or "national project" work in
  sample data, and nothing that reads as one: bridges and piers on the Ring Road or any
  ring road, highways, flyovers, tunnels, ports, airports, power stations, pump houses,
  water plants, military housing, ministries, the New Administrative Capital's
  government district, or any named state body.
  - No: "Bridge piers, Ring Road", "Towers C-D, New Capital", "Pump house, Badr".
- No stencil lettering in sample data or UI (in Egypt it reads as army crates).
- No politics, religion or named public officials in sample text.

## 3. Sample sites are invented private projects

- Use **private** building types: residential towers, villas, compounds, clinics,
  offices, malls, warehouses, factory halls, fit-outs. Avoid schools and hospitals
  (they are often state projects).
- Name them generically: a building type plus a district or a letter.
  - Yes: "Tower B, New Cairo", "Villa 12, Sheikh Zayed", "Warehouse 3, Sokhna",
    "Clinic fit-out, Maadi", "Office block, Obour", "Towers C-D, Mostakbal City",
    "Riyadh office fit-out".
- Never use a real project, developer, compound, contractor or client name (no real
  compound brands, no real developers' project names, and none of Alunaut's or
  Argonaut's projects or people).
- People: common first names with a role ("Eng. Hany, site engineer", "Karim, foreman").
  No surnames that point at a real person, no photos of real people as sample users.
- Numbers are plausible and consistent across one dataset (same day, same weather,
  same crew size on every surface), and the dataset is labelled "Sample data" wherever
  a reader could take it for a real customer.

## Check before you ship

- [ ] Any week view: each site's working days and rest days follow its country (Egypt Sat-Thu,
      KSA Sun-Thu, UAE Mon-Fri), dates match weekdays, no report filled on a rest day.
- [ ] Search the data for: ring road, bridge, pier, highway, flyover, tunnel, port,
      airport, ministry, army, military, police, national, New Capital, government.
- [ ] Every site name is a building type plus a place, and none is a real project.
