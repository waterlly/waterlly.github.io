# SKYBOUND — Flight Simulator

Play: https://waterlly.github.io/

Static release: 2026-11-30. Publish the root of main through GitHub Pages; .nojekyll preserves _next assets.

## Current features

21 aircraft have experimental running system controls, cold-and-dark presets, electrical/fuel/APU/hydraulic/climate/AP interactions where applicable, native mapped switches and knobs, and replay schema 3. These are experimental source-informed adaptations, not complete real-aircraft systems validation or training software. Unknown native controls are not fabricated. Airbus emissive texture correction restores overhead legends and A350 system displays.

## Mode and controls update

A valid route now presets NAV plus ALT; the route drives the physical roll servo. A persistent AP status distinguishes paused, tracking and disconnected states. Engagement and resume remain separate pilot actions. Automatic takeoff or landing is not provided. Gate starts are cold and dark; runway, airborne and approach presets initialize matching systems and targets. AP remains pilot-engaged. HDG, ALT and VS have independent target behavior. The Systems panel groups actual model controls, validates inputs and displays selected and active AP state. All native 3D cockpit buttons are not yet modeled. Normal landing damping and flyable turn guidance fixes are included.

## Route capture and rolling wheels

AP engagement selects NAV and holds the selected/current altitude; supported jets also select safe automatic thrust. An independent route cursor handles off-route capture, wind and route completion without chasing the endpoint. Low-speed protection reduces unsafe pitch demand. All 21 player aircraft have wheel rolling tied to travel, including reverse and pause; struts, fairings and doors remain in their existing rigs.

## After-takeoff route handover

AP takeover after a runway departure continues a safe initial climb instead of capturing a height just above the runway. Jet thrust and pitch damping transition through climbout, with gentle low-altitude bank limits. Rotation keys already held at takeover are ignored until release; a fresh control input still returns manual control. Existing route tracking and rolling wheels remain included.

## Static hosting

This Pages build offers guest single-player only. Login, registration and same-origin multiplayer are disabled; no passwords are sent to GitHub Pages. Accounts, multiplayer and chat need a separately deployed backend. Online scenery services still require internet.

## Source and notices

[Application and build source snapshot](source/skybound-2026-11-30-departure.zip). Public assets are distributed in this repository. Retain all original component, aircraft, cockpit, livery, audio and library licenses and attribution manifests.

[FAR license](licenses/far-LICENSE.txt) · [FluidLab license and Required Notice](licenses/fluidlab-LICENSE.txt). Third-party components retain their terms; this README does not grant new rights or relicense them. Backend dependencies have outstanding advisories; this static release does not deploy a Node/Worker backend.
