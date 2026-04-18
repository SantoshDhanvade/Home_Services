import { useState, useEffect } from "react";

import './css/feedbacks.css';
import './css/accounts.css';
import { getAllFeedbacks, solveFeedback } from './featch_post/featch';




export default function Feedbacks() {
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [allFeedbacks, setAllFeedbacks] = useState([]);
  const [feedbacks, setFeedbacks] = useState([]);
  const [backendMsg, setBackendMsg] = useState(""); 

  useEffect(() => {
    async function fetchFeedbacks() {
      try {
        const data = await getAllFeedbacks();

        if (Array.isArray(data)) {
          setAllFeedbacks(data);
          setBackendMsg("");
        } else if (data.message) {
          setAllFeedbacks([]);
          setBackendMsg(data.message);
        }
      } catch (err) {
        setAllFeedbacks([]);
        setBackendMsg(err.message);
      }
    }
    fetchFeedbacks();
  }, []);

  useEffect(() => {
    if (selectedFilter === "all") {
      setFeedbacks(allFeedbacks);
    } else if (selectedFilter === "bad") {
      setFeedbacks(allFeedbacks.filter(f => f.rating < 2));
    } else if (selectedFilter === "good") {
      setFeedbacks(allFeedbacks.filter(f => f.rating > 3));
    } else {
      // Makes sure status matches regardless of uppercase/lowercase differences from DB
      setFeedbacks(allFeedbacks.filter(f => f.status?.toLowerCase() === selectedFilter));
    }
  }, [selectedFilter, allFeedbacks]);

  const handleSolve = async (id) => {
    try {
      await solveFeedback(id); 
      
      setAllFeedbacks(prevFeedbacks => 
        prevFeedbacks.map(f => f.id === id ? { ...f, status: "solved" } : f)
      );
      
    } catch (err) {
      setBackendMsg("Failed to solve: " + err.message);
    }
  };

  return (
    <div id="feedbacks" className="accounts">
      <h1>Feedbacks Page - {selectedFilter.charAt(0).toUpperCase() + selectedFilter.slice(1)}</h1>

      <div id="feed-button" className="menubuttons">
        <button onClick={() => setSelectedFilter("all")}>All</button>
        <button onClick={() => setSelectedFilter("pending")}>Pending</button>
        <button onClick={() => setSelectedFilter("solved")}>Solved</button>
        <button onClick={() => setSelectedFilter("bad")}>Bad Reviews (&lt; 2)</button>
        <button onClick={() => setSelectedFilter("good")}>Good Reviews (&gt; 3)</button>
      </div>

      <div id="feed-table" className="accountstable">
        <table>
          <thead>
            <tr>
              <th>Role</th>
              <th>ID</th>
              <th>User</th>
              <th>Rating</th>
              <th>Feedback</th>
              <th className="b1">Solve</th>
            </tr>
          </thead>
          <tbody>
            {feedbacks.length === 0 ? (
              <tr>
                <td colSpan="7" style={{ textAlign: "center", color: "gray" }}>
                  {backendMsg || "No Feedbacks Found"}
                </td>
              </tr>
            ) : (
              feedbacks.map((f) => {
                const isSolved = f.status?.toLowerCase() === "solved";

                return (
                  <tr key={f.id}>
                    <td>{f.role}</td>
                    <td>{f.id}</td>
                    <td>{f.user}</td>
                    <td>{f.rating}</td>
                    <td>{f.feedback}</td>
                    <td>
                      <button
                        style={{
                          backgroundColor: isSolved ? "#4CAF50" : "#9a4b3f",
                          color: "white",
                          cursor: isSolved ? "not-allowed" : "pointer",
                          border: "none",
                          padding: "10px 20px",
                          borderRadius: "4px"
                        }}
                        onClick={() => handleSolve(f.id)}
                        disabled={isSolved}
                      >
                        {isSolved ? "Solved" : "Solve"}
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}