"use client";

import { CircleMarker, MapContainer, TileLayer, Tooltip } from "react-leaflet";
import type { StoreCity } from "@/lib/storeData";
import { countFor, type MapMode } from "@/lib/mapUtil";

export default function StoreMap({
  cities,
  mode,
  pilotSlugs,
  showPilot,
  onSelect,
}: {
  cities: StoreCity[];
  mode: MapMode;
  pilotSlugs: Set<string>;
  showPilot: boolean;
  onSelect: (slug: string) => void;
}) {
  const shown = cities
    .filter((c) => countFor(c, mode) > 0)
    // draw big circles first so small ones stay clickable on top
    .sort((a, b) => countFor(b, mode) - countFor(a, mode));

  return (
    <MapContainer
      bounds={[
        [7, 68.5],
        [33.5, 97],
      ]}
      scrollWheelZoom={false}
      zoomSnap={0.25}
      boundsOptions={{ padding: [8, 8] }}
      className="h-full w-full"
      attributionControl
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        className="soft-tiles"
      />
      {shown.map((c) => {
        const n = countFor(c, mode);
        const pilot = showPilot && pilotSlugs.has(c.slug);
        return (
          <CircleMarker
            key={`${c.slug}-${mode}-${pilot}`}
            center={[c.lat, c.lng]}
            radius={5 + 4 * Math.sqrt(n)}
            pathOptions={{
              color: pilot ? "#B9631F" : "#304B7D",
              weight: pilot ? 3 : 1.5,
              fillColor: pilot ? "#E18D3D" : "#304B7D",
              fillOpacity: pilot ? 0.95 : 0.45,
            }}
            eventHandlers={{ click: () => onSelect(c.slug) }}
          >
            <Tooltip direction="top" offset={[0, -4]}>
              <div style={{ fontFamily: "inherit" }}>
                <strong>{c.name}</strong>
                {pilot && " · pilot"}
                <br />
                Exclusive: {c.ebo} · TechnoExpress: {c.tx}
              </div>
            </Tooltip>
          </CircleMarker>
        );
      })}
    </MapContainer>
  );
}
