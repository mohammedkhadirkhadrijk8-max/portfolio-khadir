# Mohammed Khadir Khadri JK

[Live portfolio](https://portfolio-khadir.vercel.app/) · [V2X benchmark](https://github.com/mohammedkhadirkhadrijk8-max/v2x-neural-rx)

Run `python3 -m http.server 8000` from the repository root and visit http://localhost:8000. Vercel serves the static files directly.

## Project guide

- Edit the project catalogue in [projects.js](projects.js). [app.js](app.js) handles search and pagination.
- [midnight.js](midnight.js) animates the wheels and illustrative airflow over the car artwork. Use the wind slider, pause button and engine detail view. Weather comes from Open-Meteo for Bengaluru.
- [jarvis.js](jarvis.js) runs a local question classifier and retrieves portfolio answers. Read-aloud uses browser speech synthesis.
- [style.css](style.css) uses Space Grotesk under the [SIL Open Font License](assets/space-license.txt).

## Quick check

Open the page at desktop and phone widths. Search for Sionna, open the engine view, and ask JARVIS about F1. Check that the clock still works when weather is unavailable.
