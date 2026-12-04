import { useEffect, useRef } from "react";
import { VStack } from "@astryxdesign/core/Layout";
import { Link } from "@astryxdesign/core/Link";
import { Text } from "@astryxdesign/core/Text";
import type { LayerSpecification, Map as MlMap, StyleSpecification } from "maplibre-gl";

// Green County as a 3D clay tile, ported from the Sign Tree service area map: real OpenStreetMap data
// from OpenFreeMap (free, no key) with hillshade from the public AWS elevation tiles, tilted like a
// diorama. Only a small tile around the county is shown (the rest is covered in page colour); the
// county itself is tinted and outlined in a line whose glow slowly breathes.
// The tile reaches just past the west line so the three school towns there (Argyle, Blanchardville,
// South Wayne) sit on it. MapLibre loads only once the map is about to scroll into view.

const STYLE_URL = "https://tiles.openfreemap.org/styles/positron";
const TERRAIN = "https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png";
const VIEW = { pitch: 52, bearing: -18 };
const BLUE = "#7e44b0"; // the theme accent (purple from the character sheet)
const TILE: [number, number][] = [
  [-89.93, 42.46],
  [-89.32, 42.46],
  [-89.32, 42.9],
  [-89.93, 42.9],
  [-89.93, 42.46],
];

// School communities from the program (see Smiles page), at their real coordinates.
const TOWNS: { name: string; at: [number, number] }[] = [
  { name: "Monroe", at: [-89.6385, 42.6011] },
  { name: "New Glarus", at: [-89.6351, 42.8144] },
  { name: "Brodhead", at: [-89.3762, 42.6183] },
  { name: "Monticello", at: [-89.5943, 42.7458] },
  { name: "Albany", at: [-89.4365, 42.7072] },
  { name: "Juda", at: [-89.504, 42.5875] },
  { name: "Argyle", at: [-89.8668, 42.7008] },
  { name: "Blanchardville", at: [-89.8623, 42.8097] },
  { name: "South Wayne", at: [-89.8762, 42.5683] },
];

const palette = {
  light: { land: "#eef1f4", green: "#e3e9ee", water: "#7cc4dc", road: "#dde1e6", shade: "#9aa3b2", mask: "#ffffff", sides: ["#e2e7ee", "#d1d8e2", "#b9c1cc"] },
  dark: { land: "#15181c", green: "#191d22", water: "#1d5a6c", road: "#262a30", shade: "#000000", mask: "#000000", sides: ["#262a31", "#1c1f25", "#0d0f12"] },
};
type Mode = keyof typeof palette;
// room round the tile: less on phones, and always extra underneath for its 3D sides
const pad = () => (window.innerWidth < 640 ? { top: 10, bottom: 40, left: 34, right: 34 } : { top: 30, bottom: 70, left: 30, right: 30 });
const modeNow = (): Mode => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");

// The glow round the county breathes slowly (opacity between these), every LAP_MS.
const LAP_MS = 4000;
const GLOW = [0.25, 0.7];

// Reshape the stock style into the clay look: land, water, roads; no labels; the tile cut out.
function clay(style: StyleSpecification, mode: Mode): StyleSpecification {
  const c = palette[mode];
  const layers = style.layers.flatMap((l): LayerSpecification[] => {
    const sl = "source-layer" in l ? l["source-layer"] : undefined;
    if (l.type === "symbol" || sl === "boundary" || sl === "building" || l.type === "fill-extrusion") return [];
    if (l.type === "background") return [{ ...l, paint: { "background-color": c.land } }];
    if (sl === "water" && l.type === "fill") return [{ ...l, paint: { "fill-color": c.water } }];
    if (sl === "waterway" && l.type === "line") return [{ ...l, paint: { "line-color": c.water, "line-width": 1 } }];
    if (l.type === "fill") return [{ ...l, paint: { "fill-color": c.green, "fill-opacity": 0.6 } }];
    if (l.type === "line" && sl === "transportation") return [{ ...l, paint: { ...l.paint, "line-color": c.road } }];
    return [];
  });
  const round = { "line-cap": "round" as const, "line-join": "round" as const };
  return {
    ...style,
    sources: {
      ...style.sources,
      shade: { type: "raster-dem", tiles: [TERRAIN], encoding: "terrarium", tileSize: 256, maxzoom: 12 },
      dem: { type: "raster-dem", tiles: [TERRAIN], encoding: "terrarium", tileSize: 256, maxzoom: 12 },
      county: { type: "geojson", data: "/map/green-county.geojson" },
      mask: { type: "geojson", data: { type: "Feature", properties: {}, geometry: { type: "Polygon", coordinates: [[[-179, -80], [179, -80], [179, 80], [-179, 80], [-179, -80]], [...TILE].reverse()] } } },
    },
    // Real elevation, raised so the gentle Driftless hills read at this zoom.
    terrain: { source: "dem", exaggeration: 4 },
    layers: [
      ...layers,
      { id: "hills", type: "hillshade", source: "shade", paint: { "hillshade-shadow-color": c.shade, "hillshade-highlight-color": c.land, "hillshade-exaggeration": 0.6 } },
      { id: "county-tint", type: "fill", source: "county", paint: { "fill-color": BLUE, "fill-opacity": mode === "light" ? 0.12 : 0.18 } },
      { id: "county-glow", type: "line", source: "county", layout: round, paint: { "line-color": BLUE, "line-width": 14, "line-blur": 9, "line-opacity": GLOW[1] } },
      { id: "county-line", type: "line", source: "county", layout: round, paint: { "line-color": BLUE, "line-width": 3 } },
      { id: "mask", type: "fill", source: "mask", paint: { "fill-color": c.mask, "fill-antialias": false } },
    ],
  };
}

export default function CountyMap() {
  const wrap = useRef<HTMLElement>(null);
  const box = useRef<HTMLElement>(null);
  const sides = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    let map: MlMap | null = null;
    let disposed = false;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // The tile's 3D sides, drawn in screen space under the canvas: the tile's edge is projected
    // with the camera and pushed down into three bands. Only edges facing the viewer are drawn.
    const drawSides = () => {
      const svg = sides.current;
      if (!map || !svg) return;
      const pts = TILE.map((p) => map!.project(p));
      const slab = Math.max(14, Math.min(44, el.clientWidth / 28));
      let area = 0;
      for (let i = 0; i < pts.length - 1; i++) area += pts[i].x * pts[i + 1].y - pts[i + 1].x * pts[i].y;
      const band = (from: number, to: number, color: string) => {
        let d = "";
        for (let i = 0; i < pts.length - 1; i++) {
          const [p, q] = [pts[i], pts[i + 1]];
          if ((area > 0 ? p.x - q.x : q.x - p.x) <= 0) continue; // faces away from the viewer
          d += `M${p.x} ${p.y + from}L${q.x} ${q.y + from}L${q.x} ${q.y + to}L${p.x} ${p.y + to}Z`;
        }
        return `<path d="${d}" fill="${color}" stroke="${color}" stroke-width="0.6"/>`;
      };
      const [a, b, c] = palette[modeNow()].sides;
      svg.innerHTML = band(slab * 0.66, slab, c) + band(slab * 0.33, slab * 0.66, b) + band(0, slab * 0.33, a);
    };

    const start = async () => {
      const [lib, style, worker] = await Promise.all([
        import("maplibre-gl"),
        fetch(STYLE_URL).then((r) => r.json() as Promise<StyleSpecification>),
        import("maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url"),
        import("maplibre-gl/dist/maplibre-gl.css"),
      ]);
      if (disposed || !box.current) return;
      // Vite bundles the worker into one file; MapLibre's own relative worker path doesn't survive bundling.
      lib.setWorkerUrl(worker.default);
      map = new lib.Map({
        container: box.current,
        style: clay(style, modeNow()),
        bounds: [TILE[0], TILE[2]],
        fitBoundsOptions: { padding: pad() },
        ...VIEW,
        interactive: false,
        attributionControl: false,
      });
      if (import.meta.env.DEV) Object.assign(window, { countyMap: map });
      for (const t of TOWNS) {
        const pin = document.createElement("div");
        pin.className = "map-pin";
        pin.innerHTML = `<span class="map-pin-dot"></span><span class="map-pin-label">${t.name}</span>`;
        new lib.Marker({ element: pin, anchor: "bottom" }).setLngLat(t.at).addTo(map);
      }
      const refit = () => map?.fitBounds([TILE[0], TILE[2]], { ...VIEW, padding: pad(), duration: 0 });
      map.on("resize", refit);
      map.on("move", drawSides);
      map.on("idle", drawSides);
      map.on("load", drawSides);
      drawSides();
      const trace = (now: number) => {
        if (disposed || !map || still) return;
        const k = (1 - Math.cos(((now % LAP_MS) / LAP_MS) * 2 * Math.PI)) / 2;
        if (map.getLayer("county-glow")) map.setPaintProperty("county-glow", "line-opacity", GLOW[0] + k * (GLOW[1] - GLOW[0]));
        requestAnimationFrame(trace);
      };
      map.once("load", () => requestAnimationFrame(trace));
    };

    // Restyle when the site's light/dark switch flips.
    const themeWatch = new MutationObserver(() => {
      if (!map) return;
      fetch(STYLE_URL)
        .then((r) => r.json())
        .then((s) => map?.setStyle(clay(s, modeNow())));
      drawSides();
    });
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          io.disconnect();
          start();
        }
      },
      { rootMargin: "600px 0px" },
    );
    io.observe(el);
    return () => {
      disposed = true;
      io.disconnect();
      themeWatch.disconnect();
      map?.remove();
    };
  }, []);

  return (
    <VStack gap={2} width="100%" hAlign="center">
      <VStack ref={wrap} className="county-map" role="img" aria-label="3D map of Green County, Wisconsin, highlighted in blue, with the nine school communities we visit">
        <svg ref={sides} className="county-map-sides" aria-hidden="true" />
        <VStack ref={box} className="county-map-canvas" />
      </VStack>
      {/* OpenStreetMap's licence asks for this credit wherever the map shows. */}
      <Text type="supporting" color="secondary">
        Map data ©{" "}
        <Link href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer" type="supporting" color="secondary">
          OpenStreetMap
        </Link>{" "}
        contributors,{" "}
        <Link href="https://openfreemap.org" target="_blank" rel="noreferrer" type="supporting" color="secondary">
          OpenFreeMap
        </Link>
      </Text>
    </VStack>
  );
}
