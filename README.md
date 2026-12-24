# UNB Fredericton campus walk

A true-scale, first-person 3D walk through the University of New Brunswick campus in Fredericton, in the browser. One metre in the scene is one metre on College Hill.

![Six of the modelled buildings](docs/preview.jpg)

This is an unofficial project. It is not affiliated with or endorsed by the University of New Brunswick or St. Thomas University.

## Run it

On a Mac, double-click `start.command`. On any system with Python 3:

```sh
cd site
python3 -m http.server 8765 --bind 127.0.0.1
```

Then open <http://localhost:8765/>. There is no build step and it works offline. Opening `index.html` straight from disk does not work, because browsers block JavaScript modules there.

Walk with WASD, look with the mouse, Shift runs, Space jumps, M opens the map. The buttons switch season and turn on flying.

## What is in here

| Path | What it is |
|---|---|
| `site/` | The app: `main.js` (walking, map, light), `world.js` and `street.js` (ground, streets), `nature.js` (sky, trees, cars), `props.js` (lamps, signs), `post.js` (final image) |
| `site/kit.js` | The modelling kit that turns a short building description into geometry |
| `site/b/` | 83 building models, one file each |
| `docs/modelling-kit.md` | How to write or change a building model |
| `src/` | The Python scripts that made the data and the test renders. They need the source data, which is not included, and were written for one machine, so expect to adapt them |

## Accuracy

Terrain, building footprints and roof heights come from a 2024 laser scan. Windows, doors and materials follow photos, so window positions are typically within a few tens of centimetres. Sides that no photo showed are estimates. The weakest are the National Research Council building, Magee House, RN Scott Hall and the Alumni Memorial Building. Houses around the campus are simplified. The reference photos belong to others and are not included.

## Data and credits

- Terrain, heights, trees and cars: CanElevation LiDAR, Natural Resources Canada (Open Government Licence – Canada)
- Outlines, paths and names: © OpenStreetMap contributors (ODbL) and Overture Maps
- Textures: Poly Haven and ambientCG (CC0)
- three.js (MIT) and Libre Franklin (OFL); their licences are in `site/lib/`

No licence has been chosen yet for the code and models in this repository.
