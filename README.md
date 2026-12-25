# SKYBOUND — Flight Simulator

Play: https://waterlly.github.io/

Static release: 2026-12-25. Publish the root of main through GitHub Pages; .nojekyll preserves _next assets.

Press F1 to hide flight overlays while keeping the current camera. Press F1 again or Escape to bring them back. Aircraft carry simplified exterior cockpit models with two crew members. Runway markings follow sampled terrain at paved airports. Choose a cold start at the gate or use the cold runway option in free flight. In Systems, select Start sequence or operate the highlighted controls manually. Each engine spools before ignition and stabilises at idle before the next starts. Stop assistance to take over remaining switches. The aircraft stays parked until you release the brake. Timing and start orders are game approximations, not aircraft operating procedures.

Use Scattered or Golden hour for sunlit volume clouds. The animation loop adapts to observed browser timing up to a 180 FPS budget. Actual frame rate depends on the device and display. Aircraft physics retain a fixed 120 Hz timestep.

Terminal buildings keep the surveyed outlines. Their facade materials are artistic interpretations based on airside photography from [AZUSA SEKKEI](https://www.azusasekkei.co.jp/en/work/view/514) and [Explore Paris](https://exploreparis.com/fr/6710-circuit-en-bus-a-l-aeroport-paris-charles-de-gaulle-voyage-au-coeur-de-notre-territoire.html). The cockpit export uses meshoptimizer and near-lossless WebP with original image dimensions and alpha. [Asset checksums](cockpits/delivery.json).

Switch to Cockpit and select Deck to set heading, altitude, vertical speed or airspeed. Select NAV or HDG and ALT or V/S, then engage AP in flight. The panel leaves A/T independent on equipped aircraft. Press H to hide the interface from the pilot seat.

Select a display to enlarge it. All 21 aircraft include the supplemental panel. Eighteen types also have live screens on the model. The C182, An-225 and 707 retain the original analog panel art. All 21 aircraft have model-specific panel textures. The A319, A320, 737-800 and 737-900 control panels show selected speed, heading, altitude and vertical speed. A319 and A320 pressure windows use fixed STD. Unmodelled 737 course selectors display dashes. Display brightness and panel illumination are separate. Rain on the windows follows the weather and atmosphere setting.

Choose Golden hour under Environment for a local sunset with scattered clouds. Press H to frame the aircraft against the light. Drag to orbit, scroll to zoom and press H or Escape to return. Overcast and rain are simulated weather presets. Aircraft lights use the electrical state. Runway lights require a lighted runway and known elevation. The textured pavement uses the local base map with the flat ellipsoid.

Inspect aircraft and liveries in the hangar. Hold Shift for 30% keyboard steering, switch to Follow on the navigation map and review up to 20 recent solo flights in the browser's local flight log. Replan restores the flight setup. Training and challenges include a level turn and a jet climb.

This complete static build includes the previous flight features and all currently implemented local updates: trim-balanced automatic altitude/vertical-speed control, wind-aware flyable turns and reverse-heading acquisition, unrestricted finite altitude selection, 21 native animated flap sets, per-leg gear and door sequencing, wheel rolling and source-derived tyre contact, force diagnostics, airport traffic, towing, boarding, models, liveries, cockpit controls and language preferences.

The facility database contains 6,386 airports, 9,637 terminal outlines, 464 terminal position points and 13,744 surveyed jet bridges. Partial surveys display only actual mapped outlines/paths; points do not become invented buildings or boarding gates. OSM is incomplete. [Data and attribution](maps/airport-facilities/manifest.json) · [OpenStreetMap contributors / ODbL](https://www.openstreetmap.org/copyright).

Flight systems and animation mechanisms remain experimental model adaptations, not certified aircraft simulation or training software. Some exteriors retain calibrated gear paths. The unqualified complete MD11 gear replacement remains disabled. Third-party licenses and asset provenance are preserved.

This Pages site provides guest single-player. Accounts, multiplayer and chat require a separately deployed backend; the static site sends no account passwords to Pages and deploys no Node/Worker backend. Online scenery still requires internet and, where applicable, the user's own provider token.

[Application and build source](source/skybound-2026-12-25.zip) · [FAR license](licenses/far-LICENSE.txt) · [FluidLab license and Required Notice](licenses/fluidlab-LICENSE.txt). This document does not relicense third-party components. Backend/development dependencies have outstanding advisories; no backend is part of this static release.
