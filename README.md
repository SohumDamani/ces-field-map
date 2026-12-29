# CES Field Map

Unofficial CES field map: live booth worth-it votes, queue, photo and note updates from attendees.

> Unofficial project. Not affiliated with CES or CTA. Verify booth locations in the official CES app.

## What it does

CES is too big to wander blindly. CES Field Map helps attendees decide where to go next using live signals from people on the floor:

- Browse seed booths by company, booth, hall, and interest
- Vote **Worth it** or **Skip**
- Post field updates with queue level, tag, and note
- Build a **Best Next Booth** route for 30, 60, or 120 minutes
- Rank booths by votes, queue, hiring/demo/hidden-gem tags, and recent reports

Seed booths include Mapbox, HERE, TomTom, Waymo, NVIDIA, Qualcomm, Dexmate, Bosch, and Sonatus. Booth numbers should be verified in the official CES app before visiting.

## Run locally

This is a static site. Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

Votes and updates in this standalone version are stored in browser `localStorage`. The Muse Space version stores shared attendee data.

## Project structure

```text
index.html   Page structure
styles.css   Responsive styling
app.js       Seed booths, voting, updates, Best Next Booth ranking
```

## Privacy and safety

- Opt-in updates only
- No badge scanning or private contact information
- Do not post photos of people/badges without permission
- Booth/hall location only — no live person tracking
- Report/delete moderation is required before public launch at scale

## Roadmap

- Shared backend for votes, reports, and photo uploads
- EXIF stripping and image moderation
- Add unlisted booth flow
- QR poster / public share link for CES attendees
- More verified seed booths
- Expire field data after CES

## Built by

Sohum Damani — inspired by Starlet/vector-tile work on large geospatial datasets.
