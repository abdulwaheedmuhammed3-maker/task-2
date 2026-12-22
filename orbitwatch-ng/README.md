# OrbitWatch NG

A rough, working space-technology prototype: a live International Space Station (ISS) tracker for curious students and first-time space learners in Nigeria.

## User and problem

**User:** A Nigerian student, teacher or space-curious person using a phone.

**Problem:** Learning about the ISS can feel distant and abstract. People see a speed or altitude figure but cannot relate the station's current position to a city they know.

## One end-to-end interaction

1. Choose a Nigerian city (Lagos, Ilorin, Abuja, Ibadan, Kano, Port Harcourt, Enugu or Maiduguri), or grant browser location permission.
2. The app requests the latest ISS coordinates, altitude and velocity from the Where the ISS at? API.
3. It calculates an approximate straight-line 3D distance from the selected location to the station and displays the result with the live position.

The data refreshes automatically every 10 seconds. No account is required. Device location is used in memory only; it is not sent to the server or stored.

## Live prototype

https://orbitwatch-ng-production.up.railway.app

## Data source

Where the ISS at? API: https://wheretheiss.at/

The app calls `https://api.wheretheiss.at/v1/satellites/25544` through its own `/api/iss` server route.

## Run locally

Requires Node.js 20 or newer:

```bash
npm start
```

Open `http://localhost:3000`.

## Three checks

1. **City-selection check:** Choose Ilorin, then Abuja. The observation-point label should change and the distance should recalculate from the latest ISS coordinates.
2. **Live-data check:** Press **Refresh**. Latitude, longitude, altitude, speed and the position timestamp should update from the API response. The browser Network panel should show a successful `/api/iss` request.
3. **Location-permission check:** Press **Use my location** and grant permission. The selector should show “Your location” and the distance should use the device coordinates. Denying permission should produce a clear message while leaving city selection usable.

## Limitations

- The ISS feed depends on an external API and an internet connection. A provider outage can prevent new updates.
- Distance is a geometry-based estimate using a spherical Earth model, not a precision navigation measurement.
- Distance does **not** mean the ISS is visible from that location. This prototype does not calculate visibility windows, cloud cover, local twilight, elevation above the horizon or satellite-pass predictions.
- City coordinates represent approximate city centres, not the user's exact position.
- The orbital illustration is schematic, not a map or a to-scale trajectory.
- This prototype tracks the ISS only; it does not track Nigerian satellites or other spacecraft.

## Built with

Vanilla HTML, CSS and JavaScript; Node.js HTTP server; Where the ISS at? API; Railway hosting.

**Status:** Prototype / educational demo. Not intended for navigation or mission operations.
