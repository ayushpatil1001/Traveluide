import React, { useState } from "react";
import "./LearningPlatform.css";

function LearningPlatform() {
  const [activeTab, setActiveTab] = useState("jobs");

  const jobs = [
    {
      company: "Google",
      role: "Software Engineer Intern",
      location: "Remote",
      eligibility: "Final Year Students",
    },
    {
      company: "Infosys",
      role: "Backend Developer",
      location: "Hybrid",
      eligibility: "All Graduates",
    },
  ];

  const resources = [
    { title: "DSA Notes PDF", type: "PDF" },
    { title: "Interview Preparation Guide", type: "Document" },
    { title: "JavaScript Basics Tutorial", type: "Link" },
  ];

  const series = [
    {
      day: 1,
      title: "Python Basics",
      video: "https://www.youtube.com/embed/rfscVS0vtbw",
    },
    {
      day: 2,
      title: "Variables & Data Types",
      video: "https://www.youtube.com/embed/_uQrJ0TkZlc",
    },
  ];

  return (
    <div className="container">
      <h1>Student Job & Learning Platform</h1>

      <div className="tabs">
        <button onClick={() => setActiveTab("jobs")}>Jobs</button>
        <button onClick={() => setActiveTab("resources")}>Resources</button>
        <button onClick={() => setActiveTab("series")}>Learning Series</button>
      </div>

      {activeTab === "jobs" && (
        <div>
          <h2>Job Opportunities</h2>
          {jobs.map((job, index) => (
            <div key={index} className="card">
              <h3>{job.company}</h3>
              <p><strong>Role:</strong> {job.role}</p>
              <p><strong>Location:</strong> {job.location}</p>
              <p><strong>Eligibility:</strong> {job.eligibility}</p>
              <button className="apply-btn">Apply Now</button>
            </div>
          ))}
        </div>
      )}

      {activeTab === "resources" && (
        <div>
          <h2>Learning Resources</h2>
          {resources.map((res, index) => (
            <div key={index} className="card">
              <h3>{res.title}</h3>
              <p>Type: {res.type}</p>
              <button className="apply-btn">View</button>
            </div>
          ))}
        </div>
      )}

      {activeTab === "series" && (
        <div>
          <h2>Python 15 Days Series</h2>
          {series.map((item, index) => (
            <div key={index} className="card">
              <h3>Day {item.day}: {item.title}</h3>
              <iframe
                width="100%"
                height="315"
                src={item.video}
                title="YouTube video"
                frameBorder="0"
                allowFullScreen
              ></iframe>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default LearningPlatform;
