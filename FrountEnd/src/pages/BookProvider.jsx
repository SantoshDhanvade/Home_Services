import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getProviderById, bookProvider } from "../javaScript/api.js";
import '../css/BookProvider.css';

export default function BookProvider() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [provider, setProvider] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const [date, setDate] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });

  useEffect(() => {
    async function fetchProvider() {
      try {
        const data = await getProviderById(id);
        const found = Array.isArray(data) ? data.find(p => p.id == id) : data;
        if (found) {
          setProvider(found);
        } else {
          setMessage({ text: "Provider not found.", type: "error" });
        }
      } catch (err) {
        console.error("Error fetching provider:", err);
        setMessage({ text: "Failed to load provider details.", type: "error" });
      } finally {
        setLoading(false);
      }
    }
    fetchProvider();
  }, [id]);

  const handleBooking = async () => {
    setMessage({ text: "", type: "" });
    const userId = localStorage.getItem('userId');
    const role = localStorage.getItem('role');

    if (role !== 'Customer' || !userId) {
      setMessage({ text: "Please login as a Customer to book services.", type: "error" });
      setTimeout(() => navigate('/login'), 2000);
      return;
    }

    if (!date) {
      setMessage({ text: "Please select a date for the service.", type: "error" });
      return;
    }

    setSubmitting(true);

    try {
      const bookingData = {
        customerId: userId,
        customerName: localStorage.getItem('username') || "Customer",
        providerId: id,
        date,
        notes,
        status: "Pending"
      };

      await bookProvider(id, bookingData);
      setMessage({ text: "Booking request sent successfully!", type: "success" });
      setTimeout(() => navigate('/'), 2000);
    } catch (error) {
      setMessage({ text: "Booking failed: " + error.message, type: "error" });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div id="loading-msg">Loading Provider...</div>;
  if (!provider && !loading) return <div id="error-msg">Provider Not Found</div>;

  return (
    <div id="book-provider-page">
      <div id="booking-card">
        
        <div id="booking-header">
          <h1>Book Service</h1>
          <p id="sub-text">with {provider.name}</p>
        </div>

        <div id="provider-summary">
          <div id="provider-details">
            <h3>{provider.service || "Service Provider"}</h3>
            <p id="desc">{provider.detail || "Reliable service provider."}</p>
            <span id="rating-tag">⭐ {provider.rating || "New"}</span>
          </div>
        </div>

        {message.text && (
          <div id={`message-box-${message.type}`}>
            {message.text}
          </div>
        )}
        <div id="booking-form">
          <div className="form-group">
            <label>Select Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              id="date-input"
              min={new Date().toISOString().split("T")[0]}
            />
          </div>

          <div className="form-group">
            <label>Special Instructions / Notes</label>
            <textarea
              placeholder="Describe the issue (e.g., leaking tap in kitchen)..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={4}
              id="text-input"
            />
          </div>

          <div id="form-actions">
            <button 
              id="confirm-btn" 
              onClick={handleBooking} 
              disabled={submitting}
            >
              {submitting ? "Processing..." : "Confirm Booking"}
            </button>
            <button 
              id="cancel-btn" 
              onClick={() => navigate(-1)}
              disabled={submitting}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
