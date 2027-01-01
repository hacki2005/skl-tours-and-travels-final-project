# SKL Tours & Travels

    npm install
    npm run dev      # local site
    npm test         # message and validation tests
    npm run build    # type-check and production build

## Folders
    src/components  shared UI
    src/pages       one file per route
    src/lib         content.ts (all text, trips, prices), utils.ts
    src/hooks       useTrips, useScrollTop
    src/services    whatsapp.ts, analytics.ts
    src/utils       validation.ts, format.ts
    src/types       Trip, Vehicle, Booking
    src/assets      pictures (WebP)

## Owner edits
Open `src/lib/content.ts`. Change `price: 0` to digits only, for example `price: 4500`.
Set `active: false` to hide a trip or vehicle.
