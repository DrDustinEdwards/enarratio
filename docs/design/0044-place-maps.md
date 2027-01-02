# 0044. Place maps

Status: accepted, 2027-01-02. Builds on [0028](0028-maps.md).

## Problem

Foxing's Journal needed a map of the five places in the opening of _Crime and Punishment_. A dot
map did not fit: its dots are sized by a value, and only one landmark is named. The post shipped
a pair of PNG files instead, one for each theme. A picture of a map has the faults record 0028
removed from charts: it is blurred at any size but its own, it cannot follow the page's theme
without a second file, its places are not in a table, and a keyboard or screen reader gets one
alt text. Dustin asked on 2027-01-02 for maps and graphs that follow light and dark by themselves.

## Decision

1. **`placeMap` in `enarratio/map`.** Places are given in order and numbered in it. Each is a
   circle in the first series color holding its number in that series' text color, so the pair
   already passes the theme's contrast check.
2. **Every place is named on the map.** A name goes right of its number, else left, above or
   below: the first side clear of the other places, names, routes' words and the scale bar, and
   inside the map. Street names are placed after, so they give way. When any name has no clear
   side, all of them move to a key under the map, each with its numbered circle: a phone drawing
   of five places a few streets apart printed one name over another place's number (Dustin's
   Petersburg map, 2027-01-02). A key sends the reader back and forth, so it is the fallback only.
3. **Routes are straight and measured.** A route joins two places by name with a dashed line and
   prints the great-circle distance between them (haversine on the mean earth radius), rounded to
   10 m under a kilometer and to a tenth of a kilometer above; in imperial units, to 50 ft under
   a fifth of a mile and to a tenth of a mile above. The caller may print other words. A walked
   path along streets is not drawn: it would need the caller's route geometry and a claim about
   which way someone went.
4. **A scale bar**, bottom left: the longest of 1, 2 or 5 times a power of ten that is no more
   than a quarter of the map's width, measured along the extent's south edge.
5. **Water.** A basemap layer with `tone: "water"` is drawn under the streets as broad bands
   (lines) and filled areas, in `--enarratio-water`, which falls back to the grid color so no
   theme has to change. A design system sets it once for both themes.
6. **Words and table.** The summary lists the places in order and each route's distance. The
   table gives number, place, note (when any place has one), longitude and latitude.
7. **Reading order** is the numbered order, not north to south: the caller's order is the story.

## Not done here

- No walked routes, arrows or times.
- No clustering: places too close to tell apart are the caller's to move apart by choosing the
  extent.
