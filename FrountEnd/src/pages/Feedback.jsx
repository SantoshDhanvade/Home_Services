import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

// MOCKED API for the preview environment.
// In your local project, replace this with: import { postFeedback } from '../javaScript/api.js';
const postFeedback = async (payload) => {
    return new Promise((resolve) => setTimeout(resolve, 1000));
};

// NOTE: In your local project, be sure to include your CSS import:
// import '../css/feedback.css';

export default function Feedback() {
    const navigate = useNavigate();
    const [feedbackText, setFeedbackText] = useState('');
    const [rating, setRating] = useState('5');
    const [submitting, setSubmitting] = useState(false);
    
    const [message, setMessage] = useState({ text: '', type: '' }); 

    useEffect(() => {
        const role = localStorage.getItem('role');
        
        // If there is NO role found, the user is not logged in.
        if (!role) {
            setMessage({ 
                text: 'You must be logged in to submit feedback. Redirecting to login...', 
                type: 'error' 
            });
            const timer = setTimeout(() => navigate('/login'), 2000);
            return () => clearTimeout(timer);
        }
    }, [navigate]);

    const handleSubmit = async () => {
        setMessage({ text: '', type: '' });

        const role = localStorage.getItem('role');
        
        // Final check before submission
        if (!role) {
            setMessage({ text: 'Please log in to submit feedback.', type: 'error' });
            setTimeout(() => navigate('/login'), 2000);
            return;
        }

        if (!feedbackText.trim()) {
            setMessage({ text: 'Please enter your review text.', type: 'error' });
            return;
        }

        setSubmitting(true);
        try {
            const payload = {
                user: localStorage.getItem('username') || localStorage.getItem('user') || 'anonymous',
                role: role, // Dynamically sets to 'Customer' or 'Provider'
                rating: Number(rating),
                feedback: feedbackText,
                status: 'pending'
            };

            await postFeedback(payload);

            setMessage({ 
                text: 'Thank you — your feedback was submitted and will be visible to admin.', 
                type: 'success' 
            });
            
            setFeedbackText('');
            
            setTimeout(() => navigate('/'), 2000);

        } catch (err) {
            setMessage({ text: 'Could not submit feedback: ' + err.message, type: 'error' });
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <>
            <div className="feedback-container" >
                <div id="heading">
                    <h1>Write your Feedback Here</h1>
                </div>

                {message.text && (
                    <p className={`feedback-message ${message.type}`} >
                        {message.text}
                    </p>
                )}

                <div id="textc" >
                    <textarea 
                        name="feedbacktext" 
                        id="feedbacktext" 
                        value={feedbackText} 
                        onChange={e => setFeedbackText(e.target.value)} 
                        rows={6} 
                        placeholder="Share your experience..."
                    />
                </div>

                <div id="rating-container" >
                    <label htmlFor="ratingselect" >Rating:</label>
                    <select 
                        name="rating" 
                        id="ratingselect" 
                        value={rating} 
                        onChange={e => setRating(e.target.value)}
                    >
                        <option value="1">1 - Poor</option>
                        <option value="2">2 - Fair</option>
                        <option value="3">3 - Good</option>
                        <option value="4">4 - Very Good</option>
                        <option value="5">5 - Excellent</option>
                    </select>
                </div>

                <div id="submitbtnc" >
                    <button 
                        id="submitbtn" 
                        onClick={handleSubmit} 
                        disabled={submitting}
                    >
                        {submitting ? 'Submitting...' : 'Submit Feedback'}
                    </button>
                </div>
            </div>
        </>
    );
}