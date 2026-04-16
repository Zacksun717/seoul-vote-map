"use client";

import { useState, useCallback, useRef } from "react";
import dynamic from "next/dynamic";
import { places as placesData, USERS, TAGS } from "@/data/places";
import { initPlacesWithVotes, saveVotes } from "@/lib/votes";
import Sidebar from "./Sidebar";

const MapView = dynamic(() => import("./MapView"), { ssr: false });

export default function VoteApp() {
  const [places, setPlaces] = useState(() => initPlacesWithVotes(placesData));
  const [activeFilters, setActiveFilters] = useState(new Set(TAGS));
  const [activeUsers, setActiveUsers] = useState(new Set());
  const [flyTarget, setFlyTarget] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  const markerRefs = useRef({});

  const toggleVote = useCallback((placeId, user) => {
    setPlaces((prev) => {
      const next = prev.map((p) =>
        p.id === placeId
          ? { ...p, votes: { ...p.votes, [user]: !p.votes[user] } }
          : p
      );
      saveVotes(next);
      return next;
    });
  }, []);

  const toggleFilter = useCallback((tag) => {
    setActiveFilters((prev) => {
      const next = new Set(prev);
      if (next.has(tag)) next.delete(tag);
      else next.add(tag);
      return next;
    });
  }, []);

  const toggleUserFilter = useCallback((user) => {
    setActiveUsers((prev) => {
      const next = new Set(prev);
      if (next.has(user)) next.delete(user);
      else next.add(user);
      return next;
    });
  }, []);

  const filteredPlaces = places.filter((p) => {
    const passesTag = p.tags.some((t) => activeFilters.has(t));
    if (!passesTag) return false;
    if (activeUsers.size === 0) return true;
    return [...activeUsers].every((u) => p.votes[u]);
  });

  const handleLocate = (place) => {
    setFlyTarget([place.latitude, place.longitude]);
    setSelectedId(place.id);
    setTimeout(() => {
      markerRefs.current[place.id]?.openPopup();
    }, 900);
  };

  return (
    <div className="app">
      <Sidebar
        places={places}
        activeFilters={activeFilters}
        activeUsers={activeUsers}
        selectedId={selectedId}
        onToggleFilter={toggleFilter}
        onSelectAllFilters={() => setActiveFilters(new Set(TAGS))}
        onClearFilters={() => setActiveFilters(new Set())}
        onToggleUserFilter={toggleUserFilter}
        onSelectAllUsers={() => setActiveUsers(new Set(USERS))}
        onClearUsers={() => setActiveUsers(new Set())}
        onToggleVote={toggleVote}
        onLocate={handleLocate}
      />
      <MapView
        filteredPlaces={filteredPlaces}
        flyTarget={flyTarget}
        markerRefs={markerRefs}
        onToggleVote={toggleVote}
      />
    </div>
  );
}
