import React, { useEffect, useState } from "react";
import axios from "axios";

function Jobs() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    const res = await axios.get(
      "http://localhost:5000/api/jobs/city/Toronto"
    );

    setJobs(res.data);
  };

  const applyJob = async (jobId) => {
    const res = await axios.post(
      "http://localhost:5000/api/applications/apply",
      {
        studentEmail: "rahul@gmail.com",
        jobId
      }
    );

    alert(res.data.message);
  };

  return (
    <div>
      <h2>Available Jobs in Toronto</h2>

      {jobs.map((job) => (
        <div
          key={job._id}
          style={{
            border: "1px solid #ddd",
            borderRadius: "10px",
            padding: "15px",
            margin: "15px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
          }}
        >
          <h3>{job.title}</h3>
          <p>{job.description}</p>
          <p><b>Pay:</b> {job.pay} CAD</p>
          <p><b>City:</b> {job.city}</p>
          <p><b>Category:</b> {job.category}</p>

          <button onClick={() => applyJob(job._id)}>
            Apply Now
          </button>
        </div>
      ))}
    </div>
  );
}

export default Jobs;