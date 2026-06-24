import React, { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import JobList from "./components/JobList";
import Filters from "./components/Filters";
import jobsData from "./data/jobs.json";

const App = () => {
  const [filters, setFilters] = useState({ role: "", location: "" });
  const [bookmarks, setBookmarks] = useState([]);

  const filteredJobs = jobsData.filter((job) =>
    job.role.toLowerCase().includes(filters.role.toLowerCase()) &&
    job.location.toLowerCase().includes(filters.location.toLowerCase())
  );

  const handleBookmark = (job) => {
    if (!bookmarks.find((b) => b.id === job.id)) {
      setBookmarks([...bookmarks, job]);
    }
  };

  return (
    <div>
      <Header />
      <Filters filters={filters} setFilters={setFilters} />
      <h2>Available Jobs</h2>
      <JobList jobs={filteredJobs} onBookmark={handleBookmark} />
      <h2>Bookmarked Jobs</h2>
      <JobList jobs={bookmarks} onBookmark={() => {}} />
      <Footer />
    </div>
  );
};

export default App;
