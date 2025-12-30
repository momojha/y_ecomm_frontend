import React from "react";

const AGE_OPTIONS = [
  "3-4", "4-5", "5-6", "6-7", "7-8",
  "8-9", "9-10", "10-11", "11-12",
  "12-13", "13-14"
];

export default function ProductFilter({ filters, setFilters }) {
  return (
    <div style={box}>
      <h3>Filter Products</h3>

      {/* CATEGORY */}
      <select
        value={filters.category}
        onChange={(e) => setFilters({ ...filters, category: e.target.value })}
      >
        <option value="">All Categories</option>
        <option value="Leggings">Leggings</option>
        <option value="Jeggings">Jeggings</option>
      </select>

      {/* AGE */}
      <select
        value={filters.ageGroup}
        onChange={(e) => setFilters({ ...filters, ageGroup: e.target.value })}
      >
        <option value="">All Ages</option>
        {AGE_OPTIONS.map((age) => (
          <option key={age} value={age}>
            {age} Years
          </option>
        ))}
      </select>

      {/* COLOUR */}
      <select
        value={filters.colour}
        onChange={(e) => setFilters({ ...filters, colour: e.target.value })}
      >
        <option value="">All Colours</option>
        <option value="Black">Black</option>
        <option value="Blue">Blue</option>
        <option value="Red">Red</option>
        <option value="Pink">Pink</option>
      </select>
    </div>
  );
}

const box = {
  background: "#fff",
  padding: 16,
  borderRadius: 10,
  display: "flex",
  gap: 10,
  flexDirection: "column",
};
