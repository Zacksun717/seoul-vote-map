"use client";

import {
  USERS,
  TAGS,
  TAG_COLORS,
  TAG_LABELS,
  USER_COLORS,
} from "@/data/places";
import { getVoteCount } from "@/lib/votes";

export default function Sidebar({
  places,
  activeFilters,
  activeUsers,
  selectedId,
  onToggleFilter,
  onSelectAllFilters,
  onClearFilters,
  onToggleUserFilter,
  onSelectAllUsers,
  onClearUsers,
  onToggleVote,
  onLocate,
}) {
  const filteredPlaces = places.filter((p) => {
    const passesTag = p.tags.some((t) => activeFilters.has(t));
    if (!passesTag) return false;
    if (activeUsers.size === 0) return true;
    return [...activeUsers].every((u) => p.votes[u]);
  });

  const sortedPlaces = [...filteredPlaces].sort(
    (a, b) => getVoteCount(b.votes) - getVoteCount(a.votes)
  );

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h1>首尔旅游投票地图</h1>
        <p className="subtitle">Seoul Travel Vote Map</p>
      </div>

      {/* Tag filters */}
      <div className="filter-section">
        <div className="filter-title">
          <span>筛选分类 Filter</span>
          <div className="filter-actions">
            <button onClick={onSelectAllFilters}>全选</button>
            <button onClick={onClearFilters}>清除</button>
          </div>
        </div>
        <div className="filter-tags">
          {TAGS.map((tag) => (
            <button
              key={tag}
              className={`tag-btn ${activeFilters.has(tag) ? "active" : ""}`}
              style={{ "--tag-color": TAG_COLORS[tag] }}
              onClick={() => onToggleFilter(tag)}
            >
              {TAG_LABELS[tag]}
            </button>
          ))}
        </div>
      </div>

      {/* User vote filters */}
      <div className="filter-section">
        <div className="filter-title">
          <span>谁想去 Who Voted</span>
          <div className="filter-actions">
            <button onClick={onSelectAllUsers}>全选</button>
            <button onClick={onClearUsers}>清除</button>
          </div>
        </div>
        <div className="filter-tags">
          {USERS.map((user) => (
            <button
              key={user}
              className={`tag-btn ${activeUsers.has(user) ? "active" : ""}`}
              style={{ "--tag-color": USER_COLORS[user] }}
              onClick={() => onToggleUserFilter(user)}
            >
              {user}
            </button>
          ))}
        </div>
        {activeUsers.size > 0 && (
          <div className="filter-hint">
            {activeUsers.size === 1
              ? `显示 ${[...activeUsers][0]} 想去的地点`
              : `显示 ${[...activeUsers].join(" + ")} 都想去的地点`}
          </div>
        )}
      </div>

      {/* Location list */}
      <div className="location-list">
        <div className="list-header">
          地点列表 ({sortedPlaces.length}/{places.length})
        </div>
        {sortedPlaces.map((place) => {
          const count = getVoteCount(place.votes);
          return (
            <div
              key={place.id}
              className={`location-card ${
                selectedId === place.id ? "selected" : ""
              }`}
              onClick={() => onLocate(place)}
            >
              <div className="card-top">
                <div className="card-name">
                  <strong>{place.name_cn}</strong>
                  <span className="name-en">{place.name_en}</span>
                </div>
                <div
                  className={`vote-badge ${count > 0 ? "has-votes" : ""}`}
                  title={`${count}/4 votes`}
                >
                  {count > 0 ? `${count}/4` : "—"}
                </div>
              </div>
              <div className="card-tags">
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
              <div className="card-voters">
                {USERS.map((u) => (
                  <button
                    key={u}
                    className={`voter-btn ${place.votes[u] ? "voted" : ""}`}
                    style={{ "--user-color": USER_COLORS[u] }}
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleVote(place.id, u);
                    }}
                    title={`${u}: ${place.votes[u] ? "想去" : "未选"}`}
                  >
                    {u}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
}
