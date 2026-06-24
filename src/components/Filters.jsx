import React from "react";

const Filters = ({ filters, setFilters }) => {
  return (
    <div style={{ margin: "20px 0" }}>
      <input
        type="text"
        placeholder="Search by role..."
        value={filters.role}
        onChange={(e) => setFilters({ ...filters, role: e.target.value })}
      />
      <input
        type="text"
        placeholder="Search by location..."
        value={filters.location}
        onChange={(e) => setFilters({ ...filters, location: e.target.value })}
        style={{ marginLeft: "10px" }}
      />
    </div>
  );
};

export default Filters;
