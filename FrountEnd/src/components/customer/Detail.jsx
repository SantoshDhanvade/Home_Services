import { useEffect, useState, useCallback } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { getProviderById, getReviews } from '../../javaScript/api.js'; 
import '../../css/detailcus.css';

export default function Detail() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const id = searchParams.get('id');

  const [provider, setProvider] = useState(null);
  const [reviews, setReviews] = useState([]); 
  const [loading, setLoading] = useState(true);
  const [reviewsLoading, setReviewsLoading] = useState(false); 
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    async function fetchProvider() {
      if (!id) return;
      try {
        const data = await getProviderById(id);
        const providerData = Array.isArray(data) ? data.find(p => p.id == id) : data;
        setProvider(providerData || null);
      } catch (err) { 
        console.error("Error fetching provider:", err); 
      } finally { 
        setLoading(false); 
      }
    }
    fetchProvider();
  }, [id]);

  useEffect(() => {
    if (activeTab === 'reviews' && id) {
        setReviewsLoading(true);
        getReviews(id)
            .then(data => {
                if (Array.isArray(data)) {
                    setReviews(data);
                } else {
                    setReviews([]);
                }
            })
            .catch(err => console.error("Error fetching reviews:", err))
            .finally(() => setReviewsLoading(false));
    }
  }, [activeTab, id]);

  const handleReview = useCallback(() => {
    const role = localStorage.getItem('role');
    if (role !== 'Customer') {
      if(window.confirm('Login to review?')) navigate('/login');
      return;
    }
    navigate(`/HomeServiceProvider/customer/review?provider=${id}`);
  }, [navigate, id]);

  if (loading) return <div id="loading-msg">Loading...</div>;
  if (!provider) return <div id="loading-msg">Provider not found.</div>;

  // Add this safe parsing logic right here
  let displayService = "Service";
  if (provider.services) {
    try {
      const parsed = JSON.parse(provider.services);
      displayService = Array.isArray(parsed) ? parsed[0] : provider.services;
    } catch (e) {
      displayService = provider.services; // Fallback to raw string if it's not JSON
    }
  }

  return (
    <div id="customerdetail">
      <div id="detail-header">
        <div id="detail-img-box">
          <img src={provider.image || 'https://placehold.co/600x400?text=Provider'} alt={provider.name} />
        </div>
        <div id="detail-info">
          <div id="info-top">
            <h1>{provider.name}</h1>
            <span id="service-badge">{displayService}</span>
          </div>
          <div id="meta-row">
            <span id="rating">⭐ {provider.rating || 'New'}</span>
            <span id="location">📍 {provider.taluka || "Location"}, {provider.district || ''}</span>
          </div>
          <p id="description">{provider.short_description || 'No description provided.'}</p>
          <div id="detail-actions">
            <button id="book-btn" onClick={() => navigate(`/HomeServiceProvider/customer/bookProvider/${provider.id}`)}>Book Now</button>
            <button id="review-btn" onClick={handleReview}>Write a Review</button>
          </div>
        </div>
      </div>

      <div id="detail-tabs">
        <button id={activeTab === 'overview' ? 'tab-btn-active' : 'tab-btn'} onClick={() => setActiveTab('overview')}>Overview</button>
        <button id={activeTab === 'reviews' ? 'tab-btn-active' : 'tab-btn'} onClick={() => setActiveTab('reviews')}>Reviews</button>
      </div>

      <div id="tab-content">
        {activeTab === 'overview' && (
          <div className="content-card fade-in">
            <h3>About Service</h3>
            <p>{provider.description}</p>
            <div id="specs-grid">
                <div id="spec-box"><small>Experience</small><strong>{provider.experience || "N/A"}</strong></div>
                <div id="spec-box"><small>Education</small><strong>{provider.education || "N/A"}</strong></div>
                <div id="spec-box"><small>Response Time</small><strong>{provider.response_time || "N/A"}</strong></div>
                <div id="spec-box"><small>Availability</small><strong>{provider.availability || "N/A"}</strong></div>
                <div id="spec-box"><small>Contact</small><strong>{provider.phone || "N/A"}</strong></div>
            </div>
          </div>
        )}
        
        {activeTab === 'reviews' && (
          <div className="content-card fade-in">
            <h3>Customer Feedback</h3>
            
            {reviewsLoading ? (
                <p className="loading-text">Loading reviews...</p>
            ) : reviews.length > 0 ? (
                <div id="reviews-list">
                    {reviews.map((r) => (
                        <div key={r.id} id="review-card">
                            <div id="review-header">
                                <strong>{r.user || "Anonymous"}</strong>
                                <span className="rating-stars">
                                    {"⭐".repeat(r.rating || 0)}
                                </span>
                            </div>
                            <p>"{r.feedback}"</p>
                            {r.images && r.images.length > 0 && (
                                <div className="review-images-container">
                                    {r.images.map((img, idx) => (
                                        <img key={idx} src={img} alt="Review" className="review-thumb" />
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            ) : (
                <p className="no-reviews-msg">
                    Reviews are not available.
                </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}