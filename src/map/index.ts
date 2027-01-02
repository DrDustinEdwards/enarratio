/**
 * `enarratio/map`: maps drawn on the server from the caller's GeoJSON (design). A dot
 * map sizes points by value over a quiet basemap; a choropleth shades regions in five labeled
 * steps; a place map numbers and names places, with measured routes and a scale bar. Enarratio ships no boundaries. No dependencies.
 *
 * @packageDocumentation
 */

export { type ChoroplethMapOptions, choroplethMap } from "./choropleth.js";
export { type DotMapOptions, dotMap, type MapLandmark } from "./dot.js";
export type { BasemapLayer } from "./draw.js";
export { type MapPlace, type MapRoute, type PlaceMapOptions, placeMap } from "./place.js";
export type {
  GeoExtent,
  GeoFeature,
  GeoFeatureCollection,
  GeoGeometry,
  GeoJson,
  GeoPosition,
  Projection,
} from "./geo.js";
