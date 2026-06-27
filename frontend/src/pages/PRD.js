import React from "react";
import "./PRD.css";

function PRD() {
  return (
    <div className="prd-container">
      <h1>Student Job & Learning Platform</h1>
      <p className="subtitle">Product Requirements Document (PRD)</p>

      <section>
        <h2>1. Overview</h2>
        <p>
          A web application designed to help students discover job opportunities,
          access learning resources, and follow structured learning series.
        </p>
      </section>

      <section>
        <h2>2. Target Users</h2>
        <ul>
          <li>College Students</li>
          <li>Final-year Students</li>
          <li>Fresh Graduates</li>
        </ul>
      </section>

      <section>
        <h2>3. Core Features</h2>

        <div className="card">
          <h3>Job Opportunities</h3>
          <p>
            View company name, job role, location, eligibility and apply via
            external link.
          </p>
        </div>

        <div className="card">
          <h3>Resources</h3>
          <p>
            Access PDFs, notes, interview prep materials and save liked resources.
          </p>
        </div>

        <div className="card">
          <h3>Learning Series</h3>
          <p>
            Structured video learning like "Python in 15 Days" with embedded YouTube videos.
          </p>
        </div>
      </section>

      <section>
        <h2>4. Tech Stack</h2>
        <ul>
          <li>Frontend: React.js</li>
          <li>Backend: FastAPI</li>
          <li>Database: PostgreSQL / MySQL</li>
          <li>Authentication: JWT</li>
        </ul>
      </section>

      <section>
        <h2>5. Future Enhancements</h2>
        <ul>
          <li>Resume Builder</li>
          <li>Personalized Job Recommendations</li>
          <li>Skill-based Learning Paths</li>
          <li>Certificates for Series Completion</li>
        </ul>
      </section>
    </div>
  );
}

export default PRD;
