import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { 
  getCustomerById, getProviderById, toggleProviderStatus, 
  deleteCustomer, deleteProvider, changeCustomerPassword,
  getCustomerBookings, getCustomerReviews, deleteReview,
  updateProviderDetails 
} from "../../javaScript/api.js";
import "../../css/account.css";

export default function Account({ onClose }) {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [role, setRole] = useState("");
  const [userId, setUserId] = useState("");
  
  const [isServiceActive, setIsServiceActive] = useState(false);
  const [provDetails, setProvDetails] = useState({
    shortDescription: "", 
    description: "", experience: "", education: "", responseTime: "", availability: ""
  });
  const [isEditingProv, setIsEditingProv] = useState(false);
  const [activeTab, setActiveTab] = useState("profile");
  const [bookings, setBookings] = useState([]);
  const [myReviews, setMyReviews] = useState([]);
  const [isEditingPassword, setIsEditingPassword] = useState(false);
  const [passData, setPassData] = useState({ oldPass: "", newPass: "", confirmPass: "" });

  useEffect(() => {
    async function fetchData() {
      const storedRole = localStorage.getItem('role');
      const storedId = localStorage.getItem('userId');
      setRole(storedRole);
      setUserId(storedId);
      if (!storedId) return;

      try {
        let userData;
        if (storedRole === 'Customer') {
          userData = await getCustomerById(storedId);
          const b = await getCustomerBookings(storedId);
          const r = await getCustomerReviews(storedId);
          setBookings(b || []);
          setMyReviews(r || []);
        } else if (storedRole === 'Provider') {
          userData = await getProviderById(storedId);
          setIsServiceActive(userData.active === 1 || userData.active === true);
          setProvDetails({
            shortDescription: userData.short_description || "",
            description: userData.description || "",
            experience: userData.experience || "",
            education: userData.education || "",
            responseTime: userData.response_time || "",
            availability: userData.availability || ""
          });
        }
        if (userData) {
          setUser({
            ...userData,
            fullName: userData.name || userData.fullName, 
            profilePic: userData.image || "https://placehold.co/150x150?text=No+Img"
          });
        }
      } catch (err) { console.error(err); } finally { setLoading(false); }
    }
    fetchData();
  }, []);

  const handleToggleService = async () => {
    const newStatus = !isServiceActive;
    try { await toggleProviderStatus(userId, newStatus); setIsServiceActive(newStatus); } catch (err) { alert("Update failed"); }
  };

  const handleSaveProvDetails = async () => {
    try { await updateProviderDetails(userId, provDetails); setIsEditingProv(false); } catch (err) { alert("Failed to update details"); }
  };

  const handleDeleteReview = async (reviewId) => {
    if(!window.confirm("Delete?")) return;
    try { await deleteReview(reviewId); setMyReviews(myReviews.filter(r => r.id !== reviewId)); } catch (err) { alert("Failed"); }
  };

  const handleDeleteAccount = async () => {
    if(window.confirm("Delete Account?")) {
      try { role === 'Customer' ? await deleteCustomer(userId) : await deleteProvider(userId); localStorage.clear(); navigate('/login'); } catch(err) { alert(err.message); }
    }
  };

  if (loading) return <div id="loading">Loading...</div>;
  if (!user) return <div style={{color:'white', padding:'20px'}}>User not found</div>;

  return (
    <div id="account-card-modal">
      <button className="close-modal-btn" onClick={onClose}>&times;</button>

      {isEditingPassword ? (
        <div className="password-form-section fade-in">
            <h2>Change Password</h2>
            <input type="password" placeholder="New Password" value={passData.newPass} 
                   onChange={e => setPassData({...passData, newPass:e.target.value})} className="pass-input" />
            <div className="form-actions">
                <button className="cancel-btn" onClick={() => setIsEditingPassword(false)}>Cancel</button>
                <button className="save-btn" onClick={async () => {
                    await changeCustomerPassword(userId, passData.newPass);
                    alert("Updated"); setIsEditingPassword(false);
                }}>Update</button>
            </div>
        </div>
      ) : (
        <>
          {role === 'Customer' && (
            <div className="account-tabs">
                <button className={activeTab==='profile'?'active':''} onClick={()=>setActiveTab('profile')}>Profile</button>
                <button className={activeTab==='bookings'?'active':''} onClick={()=>setActiveTab('bookings')}>My Bookings</button>
                <button className={activeTab==='reviews'?'active':''} onClick={()=>setActiveTab('reviews')}>My Reviews</button>
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="fade-in">
                <div id="profile-header">
                    <div id="profile-img-box"><img src={user.profilePic} alt="Profile" /></div>
                    <div id="profile-title"><h1>{user.fullName}</h1><span className="role-tag">{role}</span></div>
                </div>

                {role === 'Provider' && (
                    <>
                        <div id="provider-controls">
                            <div className="status-label"><h3>Visibility Status</h3></div>
                            <button id="status-toggle" className={isServiceActive ? "active" : "inactive"} onClick={handleToggleService}>{isServiceActive ? "Active" : "Inactive"}</button>
                        </div>
                        <div style={{background:'#333', padding:'15px', borderRadius:'6px', marginBottom:'20px'}}>
                            <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'10px'}}>
                                <h3 style={{margin:0, fontSize:'16px', color:'#fff'}}>Professional Details</h3>
                                <button style={{background:'none', border:'none', color:'#4caf50', cursor:'pointer'}} onClick={() => setIsEditingProv(!isEditingProv)}>{isEditingProv ? "Cancel" : "Edit"}</button>
                            </div>
                            
                            {isEditingProv ? (
                                <div style={{display:'flex', flexDirection:'column', gap:'10px'}}>
                                    <input type="text" placeholder="Short Description (Banner)" value={provDetails.shortDescription} onChange={e=>setProvDetails({...provDetails, shortDescription:e.target.value})} className="pass-input" />
                                    <textarea placeholder="Detailed Description (Overview)" value={provDetails.description} onChange={e=>setProvDetails({...provDetails, description:e.target.value})} rows={4} className="pass-input" />
                                    <input type="text" placeholder="Experience" value={provDetails.experience} onChange={e=>setProvDetails({...provDetails, experience:e.target.value})} className="pass-input" />
                                    <input type="text" placeholder="Education" value={provDetails.education} onChange={e=>setProvDetails({...provDetails, education:e.target.value})} className="pass-input" />
                                    <input type="text" placeholder="Response Time" value={provDetails.responseTime} onChange={e=>setProvDetails({...provDetails, responseTime:e.target.value})} className="pass-input" />
                                    <input type="text" placeholder="Availability" value={provDetails.availability} onChange={e=>setProvDetails({...provDetails, availability:e.target.value})} className="pass-input" />
                                    <button onClick={handleSaveProvDetails} className="save-btn">Save Details</button>
                                </div>
                            ) : (
                                <div className="specs-grid" style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'10px'}}>
                                    <div className="info-item full-width" style={{gridColumn:'span 2'}}><label>Short Description</label><div className="value">{provDetails.shortDescription}</div></div>
                                    <div className="info-item full-width" style={{gridColumn:'span 2'}}><label>Detailed Description</label><div className="value">{provDetails.description}</div></div>
                                    <div className="info-item"><label>Experience</label><div className="value">{provDetails.experience}</div></div>
                                    <div className="info-item"><label>Education</label><div className="value">{provDetails.education}</div></div>
                                    <div className="info-item"><label>Response Time</label><div className="value">{provDetails.responseTime}</div></div>
                                    <div className="info-item"><label>Availability</label><div className="value">{provDetails.availability}</div></div>
                                </div>
                            )}
                        </div>
                    </>
                )}

                <div id="info-grid">
                    <div className="info-item"><label>Email</label><div className="value">{user.email}</div></div>
                    <div className="info-item"><label>Phone</label><div className="value">{user.phone || "N/A"}</div></div>
                    <div className="info-item full-width"><label>Address</label><div className="value">{user.address || `${user.taluka || ''}, ${user.district || ''}`}</div></div>
                </div>

                <div id="account-actions">
                    <button id="forgot-btn" onClick={() => setIsEditingPassword(true)}>Change Password</button>
                    <button id="delete-btn" onClick={handleDeleteAccount}>Delete Account</button>
                </div>
            </div>
          )}

          {activeTab === 'bookings' && (
            <div className="list-container fade-in">
                <h3>Previous Work (Bookings)</h3>
                {bookings.length === 0 ? <p className="empty-text">No bookings.</p> : bookings.map(b => (
                    <div key={b.id} className="list-item"><div><strong>{b.service}</strong><span style={{fontSize:'12px', display:'block'}}>{b.date}</span></div><span className={`status-badge ${b.status}`}>{b.status}</span></div>
                ))}
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="list-container fade-in">
                <h3>My Reviews</h3>
                {myReviews.length === 0 ? <p className="empty-text">No reviews.</p> : myReviews.map(r => (
                    <div key={r.id} className="list-item review-item"><div><strong>{r.rating}/5</strong><p>"{r.feedback}"</p></div><button className="delete-icon-btn" onClick={() => handleDeleteReview(r.id)}>🗑️</button></div>
                ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}