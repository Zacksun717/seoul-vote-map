import { USERS } from "@/data/places";

const STORAGE_KEY = "seoul-votes";

function defaultVotes() {
  const v = {};
  USERS.forEach((u) => (v[u] = false));
  return v;
}

export function loadVotes() {
  if (typeof window === "undefined") return null;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch {
    /* ignore */
  }
  return null;
}

export function saveVotes(places) {
  if (typeof window === "undefined") return;
  const data = {};
  places.forEach((p) => (data[p.id] = p.votes));
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function initPlacesWithVotes(placesData) {
  const saved = loadVotes();
  return placesData.map((p) => ({
    ...p,
    votes: saved?.[p.id] || defaultVotes(),
  }));
}

export function getVoteCount(votes) {
  return Object.values(votes).filter(Boolean).length;
}
