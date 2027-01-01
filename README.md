# APEX Motorsport

A browser-based 3D racing game prototype with a career hub, garage, collectible cars with different speed/grip profiles, adaptive AI grid, and three progressively unlocked race variants (sprint, reverse, and night endurance).

## Run locally

From this directory, start a static web server:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000` in a modern browser. Three.js is loaded from jsDelivr, so an internet connection is needed.

## Controls

- **W / Up:** accelerate
- **A / Left** and **D / Right:** steer
- **Space / S / Down:** brake
- **Escape:** leave the race

Career XP, credits, completed rounds, and unlocked cars are saved in browser local storage. Completing each championship event unlocks the next; selected cars can also be bought with earned credits.

Run the race progression checks with `node --test race-logic.test.mjs`.
