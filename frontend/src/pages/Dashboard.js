import React, { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    const res = await axios.get(
      "http://localhost:5000/api/applications/student/rahul@gmail.com"
    );

    setApplications(res.data);
  };

  return (
    <div>
      <h2>My Applications</h2>

      {applications.map((app) => (
        <div
          key={app._id}
          style={{
            border: "1px solid #ddd",
            borderRadius: "10px",
            padding: "15px",
            margin: "10px"
          }}
        >
          <p><b>Job ID:</b> {app.jobId}</p>
          <p><b>Email:</b> {app.studentEmail}</p>
          <p><b>Applied On:</b> {new Date(app.appliedAt).toLocaleString()}</p>
        </div>
      ))}
    </div>
  );
}

export default Dashboard;