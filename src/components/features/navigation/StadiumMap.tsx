"use client";

import * as React from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { Facility } from "@/types/domain";
import { facilityStyles } from "./MapLegend";

interface StadiumMapProps {
  facilities: Facility[];
  center: [number, number];
}

/** Builds a CSS-based divIcon (colored dot) — avoids bundling/broken default Leaflet marker images. */
function buildDivIcon(color: string, operational: boolean): L.DivIcon {
  return L.divIcon({
    className: "",
    html: `<span style="
      display:block;
      width:16px;
      height:16px;
      border-radius:9999px;
      background:${operational ? color : "#94a3b8"};
      border:2px solid white;
      box-shadow:0 1px 4px rgba(15,23,42,0.35);
      ${operational ? "" : "opacity:0.6;"}
    "></span>`,
    iconSize: [16, 16],
    iconAnchor: [8, 8],
  });
}

/** Ensures the map resizes correctly after mount (common Leaflet-in-flex-container issue). */
function MapResizeHandler() {
  const map = useMap();
  React.useEffect(() => {
    const timer = setTimeout(() => map.invalidateSize(), 150);
    return () => clearTimeout(timer);
  }, [map]);
  return null;
}

export default function StadiumMap({ facilities, center }: StadiumMapProps) {
  return (
    <MapContainer
      center={center}
      zoom={16}
      scrollWheelZoom={false}
      className="h-full w-full rounded-lg"
      aria-label="Interactive stadium facility map"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <MapResizeHandler />
      {facilities.map((facility) => {
        const style = facilityStyles[facility.type];
        return (
          <Marker
            key={facility.id}
            position={[facility.lat, facility.lng]}
            icon={buildDivIcon(style.color, facility.operational)}
          >
            <Popup>
              <div className="text-sm">
                <p className="font-medium">{facility.name}</p>
                <p className="text-xs text-muted-foreground">{style.label}</p>
                <p className="mt-1 text-xs">
                  {facility.operational ? "Operational" : "Closed"}
                  {facility.wheelchairAccessible ? " · Wheelchair accessible" : ""}
                </p>
              </div>
            </Popup>
          </Marker>
        );
      })}
    </MapContainer>
  );
}
