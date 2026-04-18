import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getBookings, getReviews, getProviderById } from '../../javaScript/api.js'; 
import '../../css/providerDashBord.css'; 

export default function ProviderDashboard() {
  const [activeTab, setActiveTab] = useState("bookings");
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [works, setWorks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [previewUrl,setPreviewUrl]= useState(null);

  const providerId = localStorage.getItem('userId') || '1'; 

  useEffect(() => {
    async function fetchDashboardData() {
      if (!providerId) return;
      
      setLoading(true);
      try {
        const bookingsData = await getBookings(providerId);
        if (Array.isArray(bookingsData)) {
            setBookings(bookingsData);
        }

        const reviewsData = await getReviews(providerId);
        if (Array.isArray(reviewsData)) {
            setReviews(reviewsData);
        }

        const providerData = await getProviderById(providerId);
        if (providerData && providerData.portfolio) {
            setWorks(providerData.portfolio);
        }

      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchDashboardData();
  }, [providerId]);

  const handleDetailClick = (e, id) => {
    e.stopPropagation();
    navigate(`/HomeServiceProvider/provider/detail-customer?id=${id}`);
  };

  if (loading) {
    return <div id="loading-dashboard">Loading Dashboard...</div>;
  }

  return (
    <div id="provider-dashboard">
      <div id="pd-header">
        <h1>Provider Dashboard</h1>
      </div>

      <div id="dashboard-tabs">
        <button 
          id={activeTab === "bookings" ? "tab-btn-active" : "tab-btn"} 
          onClick={() => setActiveTab("bookings")}
        >
          Bookings
        </button>
        <button 
          id={activeTab === "reviews" ? "tab-btn-active" : "tab-btn"} 
          onClick={() => setActiveTab("reviews")}
        >
          Reviews
        </button>
      </div>

      {activeTab === "bookings" && (
        <div id="bookings-section" className="fade-in">
          <h2 id="bookings-title">Your Bookings</h2>
          {bookings.length === 0 ? <p id="empty-bookings">No bookings found.</p> : (
            <div id="bookings-list">
              {bookings.map(b => (
                <div key={b.id} className="booking-card">
                  <div id="booking-main">
                    <h3>{b.customerName || b.customer?.name || "Customer"}</h3>
                    <p>Service: {b.service || "General Service"}</p>
                    <p>Date: {b.date || b.bookingDate}</p>
                    <span id={`status-${b.status?.toLowerCase() || 'pending'}`}>
                        {b.status || 'Pending'}
                    </span>
                  </div>
                  <div id="booking-actions">
                    <button onClick={(e) => handleDetailClick(e, b.id)}>View Details</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === "reviews" && (
        <div id="reviews-section" className="fade-in">
          <h2 id="reviews-title">Customer Reviews</h2>
          {reviews.length === 0 ? (
            <p id="empty-reviews">No reviews yet.</p>
          ) : (
            <div id="reviews-list">
              {reviews.map(r => (
                <div key={r.id} className="review-card">
                  
                  <div id="review-head">
                    <span id="review-user">{r.user || "Anonymous"}</span>
                    <span id="rating">⭐ {r.rating}/5</span>
                  </div>

                  <p id="comment">"{r.feedback || r.comment}"</p>
                  <span id="rdate">{r.date || "Recent"}</span>

                  {r.images && r.images.length > 0 && (
                    <div id="review-images">
                      {r.images.map((img, idx) => (
                        <img
                          key={idx}
                          src={img}
                          alt={`Review attachment ${idx+1}`}
                          onClick={() => setPreviewUrl(img)}
                        />
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {previewUrl && (
        <div id="image-modal" onClick={() => setPreviewUrl(null)}>
          <img src={previewUrl} alt="Expanded review" />
        </div>
      )}

      {activeTab === "work" && (
        <div id="previous-work-section" className="fade-in">
          <div id="work-header">
             <h2 id="work-title">Previous Work Gallery</h2>
             <button id="upload-work-btn">+ Upload New</button>
          </div>
          
          {works.length === 0 ? <p id="empty-work">No work uploaded.</p> : (
            <div id="work-grid">
              {works.map((w, idx) => (
                <div key={w.id || idx} id="work-card">
                  {w.image ? (
                    <img src={w.image} alt={w.title || "Work"} />
                  ) : (
                    <div id="work-placeholder">No Image</div>
                  )}
                  <p id="work-title">{w.title || `Project ${idx + 1}`}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
