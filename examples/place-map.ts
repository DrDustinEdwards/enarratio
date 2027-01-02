// Named places in the order a walk visits them, over the caller's own streets and a canal.
import { placeMap } from "enarratio/map";

// A sample town about 1 km across, in longitude and latitude: a grid of streets and a canal.
const way = (name: string, coordinates: number[][]) => ({
  type: "Feature",
  properties: { name },
  geometry: { type: "LineString", coordinates },
});
const eastWest = ["Mill Street", "Market Street", "Church Street", "Quay Street"];
const northSouth = ["North Lane", "Bridge Road", "School Lane", "Park Road"];
const streets = {
  type: "FeatureCollection",
  features: [
    ...eastWest.map((name, i) => {
      const south = 51.502 + i * 0.002;
      return way(name, [
        [-0.01, south],
        [0.006, south + 0.0005],
      ]);
    }),
    ...northSouth.map((name, i) => {
      const west = -0.0075 + i * 0.004;
      return way(name, [
        [west, 51.501],
        [west + 0.0005, 51.5095],
      ]);
    }),
  ],
};
const canal = way("Mill Canal", [
  [-0.01, 51.5078],
  [-0.004, 51.5072],
  [0.001, 51.5052],
  [0.006, 51.505],
]);

export default placeMap({
  data: [
    { name: "The lodging", longitude: -0.0052, latitude: 51.5082, note: "Where the walk starts" },
    { name: "Canal bridge", longitude: -0.0033, latitude: 51.507 },
    { name: "Market well", longitude: 0.0008, latitude: 51.5046 },
    { name: "The pawnshop", longitude: 0.0046, latitude: 51.5026, note: "Where it ends" },
  ],
  routes: [{ from: "The lodging", to: "The pawnshop" }],
  basemap: [
    { geometry: canal, tone: "water" },
    { geometry: streets, labels: "name" },
  ],
  title: "The walk crosses the town in under a kilometer",
  alt: "Map of a sample town with four numbered places: the lodging in the north-west, a canal bridge, the market well, and the pawnshop in the south-east, 920 meters from the lodging in a straight line.",
  caption: "Illustrative data.",
  source: "Illustrative data made up for this gallery",
});
