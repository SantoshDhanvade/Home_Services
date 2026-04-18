import { useState, useEffect } from "react";
import './css/accounts.css'; 
import { getAllProviders, suspendProvider, deleteProvider } from './featch_post/featch.js';

export default function ProviderAccounts() {
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [allProviders, setAllProviders] = useState([]);
  const [providers, setProviders] = useState([]);
  const [backendMsg, setBackendMsg] = useState(""); 

  useEffect(() => {
    fetchProviders();
  }, []);

  async function fetchProviders() {
    try {
      const data = await getAllProviders();
      if (Array.isArray(data)) {
        setAllProviders(data);
        setBackendMsg("");
      } else {
        setAllProviders([]);
      }
    } catch (err) {
      setAllProviders([]);
      setBackendMsg(err.message);
    }
  }

  useEffect(() => {
    if (selectedFilter === "all") {
      setProviders(allProviders);
    } else if (selectedFilter === "suspended") {
      setProviders(allProviders.filter(p => p.suspended === 1 || p.suspended === true));
    } else if (selectedFilter === "active") {
      setProviders(allProviders.filter(p => !p.suspended));
    }
  }, [selectedFilter, allProviders]);

  const handleSuspend = async (id) => {
    try {
      const response = await suspendProvider(id);
      setAllProviders(prev => prev.map(p => {
        if (p.id === id) {
            return { ...p, suspended: response.suspended };
        }
        return p;
      }));
    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  const handleDelete = async (id) => {
    if(!window.confirm("Delete this provider?")) return;
    try {
      await deleteProvider(id);
      setAllProviders(prev => prev.filter(p => p.id !== id));
    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  // --- HELPER TO FORMAT SERVICES ---
  const formatServices = (servicesData) => {
    if (!servicesData) return "General"; // Default if empty
    try {
      const parsed = JSON.parse(servicesData);
      if (Array.isArray(parsed)) {
        return parsed.join(", ");
      }
      return servicesData;
    } catch (e) {
      return servicesData;
    }
  };

  return (
    <div id="providerAccounts" className="accounts">
      <h1>Provider Accounts - {selectedFilter.charAt(0).toUpperCase() + selectedFilter.slice(1)}</h1>

      <div id="provbutton" className="menubuttons">
        <button onClick={() => setSelectedFilter("all")}>All Accounts</button>
        <button onClick={() => setSelectedFilter("active")}>Active Accounts</button>
        <button onClick={() => setSelectedFilter("suspended")}>Suspended Accounts</button>
      </div>

      <div id="provtable" className="accountstable">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Status</th>
              <th>Services</th>
              <th className="b1">Action</th>
              <th className="b1">Delete</th>
            </tr>
          </thead>
          <tbody>
            {providers.length === 0 ? (
              <tr>
                <td colSpan="7" style={{ textAlign: "center", color: "#808080" }}>
                  {backendMsg || "No Provider Accounts Found"}
                </td>
              </tr>
            ) : (
              providers.map((provider) => {
                const isSuspended = provider.suspended === 1 || provider.suspended === true;

                return (
                  <tr key={provider.id} className={isSuspended ? "row-suspended" : ""}>
                    <td>{provider.id}</td>
                    <td>{provider.name}</td>
                    <td>{provider.email}</td>
                    <td className={isSuspended ? "status-suspended" : "status-active"}>
                        {isSuspended ? "SUSPENDED" : "Active"}
                    </td>
                    <td>{formatServices(provider.services)}</td>
                    <td>
                      <button
                        style={{
                          backgroundColor: isSuspended ? "#ff0101ff" : "#01fd50ff",
                          color: isSuspended ? "#FFFFFF" : "#000000",
                        }}
                        onClick={() => handleSuspend(provider.id)}
                      >
                        {isSuspended ? "Unsuspend" : "Suspend"}
                      </button>
                    </td>
                    <td>
                      <button
                        style={{ backgroundColor: "#ff0019ff", color: "#FFFFFF" }}
                        onClick={() => handleDelete(provider.id)}
                      >
                        Delete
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