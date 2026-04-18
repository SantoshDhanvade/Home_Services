import { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { getBookingById, updateBookingStatus } from '../../javaScript/api.js';
import '../../css/detailpro.css'; 

export default function Detail() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const bookingId = searchParams.get('id'); 
  
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchBooking() {
      if (!bookingId) return;
      try {
        const data = await getBookingById(bookingId);
        setBooking(data);
      } catch (err) {
        console.error("Error fetching booking:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchBooking();
  }, [bookingId]);

  const handleStatusChange = async (newStatus) => {
    try {
        await updateBookingStatus(bookingId, newStatus);
        setBooking(prev => ({ ...prev, status: newStatus }));
        alert(`Job Marked as ${newStatus}`);
    } catch (err) {
        alert("Failed to update status");
    }
  };

  if (loading) return <div id="loading-container"><p>Loading Booking Details...</p></div>;
  if (!booking) return <div id="loading-container"><p>Booking Not Found.</p></div>;

  const customerName = booking.customerName || "Unknown Customer";
  const customerPhone = booking.customerPhone || booking.phone || "N/A";
  const customerEmail = booking.customerEmail || booking.email || "N/A";
  const customerAddress = booking.address || booking.location || "Address not provided";
  const serviceDate = booking.date || booking.bookingDate;
  
  return (
    <div id="detail-page">
      <div id="detail-header">
        <div id="detail-img-container">
           <img src={`https://placehold.co/300x300?text=${customerName.charAt(0)}`} alt={customerName} />
        </div>
        
        <div id="detail-info">
          <div id="info-top">
            <h1>{customerName}</h1>
            <span id="category-badge" className={booking.status?.toLowerCase() || 'pending'}>
                {booking.status || 'Pending'}
            </span>
          </div>
          
          <div id="specs-grid" style={{marginTop: '10px', marginBottom: '20px'}}>
             <div id="spec-item">
                <span id="label">Contact No</span>
                <span id="value" style={{color: '#4caf50'}}>{customerPhone}</span>
             </div>
             <div id="spec-item">
                <span id="label">Email</span>
                <span id="value">{customerEmail}</span>
             </div>
             <div id="spec-item">
                <span id="label">Service Date</span>
                <span id="value">{serviceDate}</span>
             </div>
             <div id="spec-item">
                <span id="label">Service Required</span>
                <span id="value">{booking.service}</span>
             </div>
          </div>

          <div id="spec-item" style={{marginBottom: '20px'}}>
                <span id="label">Address</span>
                <span id="value">{customerAddress}</span>
          </div>

          <div id="action-buttons">
            <button id="book-now-btn" onClick={() => window.open(`tel:${customerPhone}`)}>
              📞 Call Customer
            </button>
            
            {booking.status !== 'Completed' && (
                <button id="message-btn" style={{borderColor: '#4caf50', color: '#4caf50'}}  
                        onClick={() => handleStatusChange('Completed')}>
                  ✅ Mark Completed
                </button>
            )}

            <button 
                id="message-btn" 
                style={{borderColor: '#2196F3', color: '#2196F3'}}
                onClick={() => navigate(`/HomeServiceProvider/provider/generate-receipt?bookingId=${bookingId}`)}>
              🧾 Generate Bill
            </button>

            <button id="message-btn" onClick={() => navigate(-1)}>
              Back
            </button>
          </div>
        </div>
      </div>

      <div id="tab-content-area">
          <div id="content-box">
            <h3>Customer Notes</h3>
            <p style={{fontStyle: 'italic', color: '#ccc'}}>
                "{booking.notes || "No special instructions provided."}"
            </p>
          </div>
      </div>
    </div>
  );
}