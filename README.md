# SKYBOUND — Flight Simulator

Play: https://waterlly.github.io/

Static release: 2026-12-14. Publish the root of main through GitHub Pages; .nojekyll preserves _next assets.

Choose Golden hour under Environment for a local sunset with scattered clouds. Press H to frame the aircraft against the light. Drag to orbit, scroll to zoom and press H or Escape to return. Overcast and rain are simulated weather presets. Aircraft lights use the electrical state. Runway lights require a lighted runway and known elevation. The textured pavement uses the local base map with the flat ellipsoid.

Inspect aircraft and liveries in the hangar. Hold Shift for 30% keyboard steering, switch to Follow on the navigation map and review up to 20 recent solo flights in the browser's local flight log. Replan restores the flight setup. Training and challenges include a level turn and a jet climb.

This complete static build includes the previous flight features and all currently implemented local updates: trim-balanced automatic altitude/vertical-speed control, wind-aware flyable turns and reverse-heading acquisition, unrestricted finite altitude selection, 21 native animated flap sets, per-leg gear and door sequencing, wheel rolling and source-derived tyre contact, force diagnostics, airport traffic, towing, boarding, models, liveries, cockpit controls and language preferences.

The facility database contains 6,386 airports, 9,637 terminal outlines, 464 terminal position points and 13,744 surveyed jet bridges. Partial surveys display only actual mapped outlines/paths; points do not become invented buildings or boarding gates. OSM is incomplete. [Data and attribution](maps/airport-facilities/manifest.json) · [OpenStreetMap contributors / ODbL](https://www.openstreetmap.org/copyright).

Flight systems and animation mechanisms remain experimental model adaptations, not certified aircraft simulation or training software. Some exteriors retain calibrated gear paths. The unqualified complete MD11 gear replacement remains disabled. Third-party licenses and asset provenance are preserved.

This Pages site provides guest single-player. Accounts, multiplayer and chat require a separately deployed backend; the static site sends no account passwords to Pages and deploys no Node/Worker backend. Online scenery still requires internet and, where applicable, the user's own provider token.

[Application and build source](source/skybound-2026-12-14-visuals.zip) · [FAR license](licenses/far-LICENSE.txt) · [FluidLab license and Required Notice](licenses/fluidlab-LICENSE.txt). This document does not relicense third-party components. Backend/development dependencies have outstanding advisories; no backend is part of this static release.
