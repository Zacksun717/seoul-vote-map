"use client";

import { useEffect, useRef } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import {
  USERS,
  TAGS,
  TAG_COLORS,
  USER_COLORS,
  SEOUL_CENTER,
} from "@/data/places";
import { getVoteCount } from "@/lib/votes";

// Fix Leaflet default icon paths for bundlers
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

function createMarkerIcon(place) {
  const count = getVoteCount(place.votes);
  const primary = TAG_COLORS[place.tags[0]] || "#666";
  const size = count > 0 ? 14 + count * 4 : 12;

  return L.divIcon({
    className: "custom-marker",
    html: `<div style="
      width:${size}px;height:${size}px;
      background:${primary};
      border:2px solid #fff;
      border-radius:50%;
      box-shadow:0 2px 6px rgba(0,0,0,0.35);
      display:flex;align-items:center;justify-content:center;
      color:#fff;font-size:9px;font-weight:700;
    ">${count > 0 ? count : ""}</div>`,
    iconSize: [size + 4, size + 4],
    iconAnchor: [(size + 4) / 2, (size + 4) / 2],
    popupAnchor: [0, -(size + 4) / 2],
  });
}

function FlyTo({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    if (center) map.flyTo(center, zoom || 15, { duration: 0.8 });
  }, [center, zoom, map]);
  return null;
}

export default function MapView({
  filteredPlaces,
  flyTarget,
  markerRefs,
  onToggleVote,
}) {
  return (
    <div className="map-wrapper">
      <MapContainer
        center={SEOUL_CENTER}
        zoom={12}
        className="map-container"
        zoomControl={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {flyTarget && <FlyTo center={flyTarget} zoom={15} />}
        {filteredPlaces.map((place) => (
          <Marker
            key={place.id}
            position={[place.latitude, place.longitude]}
            icon={createMarkerIcon(place)}
            ref={(ref) => {
              if (ref && markerRefs) markerRefs.current[place.id] = ref;
            }}
          >
            <Popup minWidth={260} maxWidth={320}>
              <div className="popup-content">
                <h3>{place.name_cn}</h3>
                <p className="popup-en">{place.name_en}</p>
                <p className="popup-desc">{place.description}</p>
                <p className="popup-addr">{place.full_address}</p>
                {place.google_maps_url && (
                  <a
                    className="popup-maps-link"
                    href={place.google_maps_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => {
                      e.stopPropagation();
                      e.preventDefault();
                      window.open(place.google_maps_url, "_blank");
                    }}
                  >
                    Google Maps
                  </a>
                )}
                <div className="popup-tags">
                  {place.tags.map((t) => (
                    <span
                      key={t}
                      className="mini-tag"
                      style={{ background: TAG_COLORS[t] }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="popup-votes">
                  <div className="popup-vote-title">
                    投票 ({getVoteCount(place.votes)}/4)
                  </div>
                  <div className="popup-voters">
                    {USERS.map((u) => (
                      <button
                        key={u}
                        className={`voter-btn ${
                          place.votes[u] ? "voted" : ""
                        }`}
                        style={{ "--user-color": USER_COLORS[u] }}
                        onClick={() => onToggleVote(place.id, u)}
                      >
                        {u}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
