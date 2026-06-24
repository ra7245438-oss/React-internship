import React from "react";

const JobCard = ({ job, onBookmark }) => {
  return (
    <div style={{ border: "1px solid #ccc", padding: "15px", margin: "10px", borderRadius: "8px" }}>
      <h3>{job.title}</h3>
      <p><strong>Company:</strong> {job.company}</p>
      <p><strong>Location:</strong> {job.location}</p>
      <p><strong>Experience:</strong> {job.experience}</p>
      <button onClick={() => onBookmark(job)}>Bookmark</button>
      <a href={job.apply_link} target="_blank" rel="noopener noreferrer">
        <button style={{ marginLeft: "10px" }}>Apply</button>
      </a>
    </div>
  );
};

export default JobCard;
