import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { postReview } from '../../javaScript/api.js'; 
import '../../css/review.css';

export default function Review() {
  const [searchParams] = useSearchParams();
  const providerId = searchParams.get('provider') || '0';
  const navigate = useNavigate();

  const [text, setText] = useState('');
  const [rating, setRating] = useState('5');
  const [images, setImages] = useState([]);  
  const [previewUrls, setPreviewUrls] = useState([]); 
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });

  useEffect(() => {
    const role = localStorage.getItem('role');
    if (role !== 'Customer') {
      setMessage({ text: 'Access Denied: Please login as a Customer.', type: 'error' });
      setTimeout(() => navigate('/login'), 2000);
    }
  }, [navigate]);

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);

    if (files.length > 5) {
      setMessage({ text: 'You can upload a maximum of 5 images.', type: 'error' });
      return;
    }

    setImages(files);
    setPreviewUrls(files.map(file => URL.createObjectURL(file)));
  };

  const handleSubmit = async () => {
    setMessage({ text: '', type: '' });

    const role = localStorage.getItem('role');
    if (role !== 'Customer') {
      setMessage({ text: 'You must be logged in to submit.', type: 'error' });
      return;
    }

    if (!text.trim()) {
      setMessage({ text: 'Please enter a description for your review.', type: 'error' });
      return;
    }

    const userId = localStorage.getItem('userId');
    if (!userId) {
      setMessage({ text: 'User ID missing. Please log in again.', type: 'error' });
      return;
    }

    setSubmitting(true);

    try {
      const formData = new FormData();
      formData.append('user', localStorage.getItem('username') || 'Anonymous');
      formData.append('userId', userId);
      formData.append('rating', rating);
      formData.append('feedback', text);

      images.forEach(img => formData.append('images', img));

      await postReview(providerId, formData);

      setMessage({ text: 'Review submitted successfully!', type: 'success' });
      setText('');
      setImages([]);
      setPreviewUrls([]);
      setRating('5');

      setTimeout(() => navigate('/'), 2000);
    } catch (err) {
      setMessage({ text: 'Submission failed: ' + err.message, type: 'error' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div id="review-page">
      <div id="review-container">
        <h2>Write a Review</h2>
        <p id="subtitle">Share your experience with Provider #{providerId}</p>

        {message.text && (
          <div id="message-box" className={message.type}>
            {message.text}
          </div>
        )}

        <div id="form-group">
          <label>Your Experience</label>
          <textarea 
            value={text} 
            onChange={e => setText(e.target.value)} 
            rows={6} 
            placeholder="Tell us about the service quality, timeliness, etc."
          />
        </div>

        <div id="form-row">
          <div id="form-group-half">
            <label>Rating</label>
            <select value={rating} onChange={e => setRating(e.target.value)}>
              <option value="5">⭐⭐⭐⭐⭐ (Excellent)</option>
              <option value="4">⭐⭐⭐⭐ (Good)</option>
              <option value="3">⭐⭐⭐ (Average)</option>
              <option value="2">⭐⭐ (Poor)</option>
              <option value="1">⭐ (Terrible)</option>
            </select>
          </div>

          <div id="form-group-half">
            <label>Attach Photos (max 5)</label>
            <input 
              type="file" 
              accept="image/*" 
              multiple   // ✅ allow multiple
              onChange={handleImageChange} 
              id="file-input"
            />
          </div>
        </div>

        {previewUrls.length > 0 && (
          <div id="img-preview-box">
            <p>Selected Images:</p>
            <div id="preview-grid">
              {previewUrls.map((url, idx) => (
                <img key={idx} src={url} alt={`Preview ${idx+1}`} />
              ))}
            </div>
          </div>
        )}

        <div id="btn-group">
          <button 
            id="submit-btn" 
            onClick={handleSubmit} 
            disabled={submitting}
          >
            {submitting ? 'Submitting...' : 'Submit Review'}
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
  );
}