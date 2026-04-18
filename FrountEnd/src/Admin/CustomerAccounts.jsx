import { useState, useEffect } from "react";
import './css/accounts.css'; 
import { getAllCustomers, suspendCustomer, deleteCustomer } from './featch_post/featch.js';

export default function CustomerAccounts() {
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [allCustomers, setAllCustomers] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [backendMsg, setBackendMsg] = useState(""); 

  useEffect(() => {
    fetchCustomers();
  }, []);

  async function fetchCustomers() {
    try {
      const data = await getAllCustomers();
      if (Array.isArray(data)) {
        setAllCustomers(data);
        setBackendMsg("");
      } else {
        setAllCustomers([]);
      }
    } catch (err) {
      setAllCustomers([]);
      setBackendMsg(err.message);
    }
  }

  // Filtering Logic
  useEffect(() => {
    if (selectedFilter === "all") 
      setCustomers(allCustomers);
    else if (selectedFilter === "suspended") 
      setCustomers(allCustomers.filter(c => c.suspended === 1 || c.suspended === true));
    else if (selectedFilter === "active") 
      setCustomers(allCustomers.filter(c => !c.suspended)); 
  
  }, [selectedFilter, allCustomers]);

  const handleSuspend = async (id) => {
    try {
      const response = await suspendCustomer(id);
      setAllCustomers(prev => prev.map(c => {
        if (c.id === id) 
            return { ...c, suspended: response.suspended };
        return c;
      }));
    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  const handleDelete = async (id) => {
    if(!window.confirm("Are you sure you want to delete this customer?")) return;
    try {
      await deleteCustomer(id);
      setAllCustomers(prev => prev.filter(c => c.id !== id));
    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  return (
    <div id="customer-Accounts" className="accounts">
      <h1>Customer Accounts - {selectedFilter.charAt(0).toUpperCase() + selectedFilter.slice(1)}</h1>

      <div id="cust-button" className="menubuttons">
        <button onClick={() => setSelectedFilter("all")}>All Accounts</button>
        <button onClick={() => setSelectedFilter("active")}>Active Accounts</button>
        <button onClick={() => setSelectedFilter("suspended")}>Suspended Accounts</button>
      </div>

      <div id="cust-table" className="accountstable">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Status</th>
              <th className="b1">Action</th>
              <th className="b1">Delete</th>
            </tr>
          </thead>
          <tbody>
            {customers.length === 0 ? (
              <tr>
                <td colSpan="6" style={{ textAlign: "center", color: "#808080" }}>
                  {backendMsg || "No Customer Accounts Found"}
                </td>
              </tr>
            ) : (
              customers.map((customer) => {
                const isSuspended = customer.suspended === 1 || customer.suspended === true;

                return (
                  <tr key={customer.id} style={{backgroundColor: isSuspended ? '#3e2a2a' : 'transparent'}}>
                    <td>{customer.id}</td>
                    <td>{customer.name}</td>
                    <td>{customer.email}</td>
                    <td style={{color: isSuspended ? '#FF0000' : '#4caf50', fontWeight: 'bold'}}>
                        {isSuspended ? "SUSPENDED" : "Active"}
                    </td>
                    <td>
                      <button
                        style={{
                          backgroundColor: isSuspended ? "#ff0101ff" : "#01fd50ff",
                          color: isSuspended ? "#FFFFFF" : "#000000",
                          width: "100%"
                        }}
                        onClick={() => handleSuspend(customer.id)}
                      >
                        {isSuspended ? "Unsuspend" : "Suspend"}
                      </button>
                    </td>
                    <td>
                      <button
                        style={{ backgroundColor: "#ff0019ff", color: "#FFFFFF" }}
                        onClick={() => handleDelete(customer.id)}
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