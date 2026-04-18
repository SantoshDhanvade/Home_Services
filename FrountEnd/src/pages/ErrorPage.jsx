import { useNavigate } from 'react-router-dom';
import '../css/error.css';

export default function ErrorPage() {
    const navigate = useNavigate();

    const handleGoHome = () => {
        const role = localStorage.getItem('role');
        if (role === 'Provider') {
            navigate('/HomeServiceProvider/provider');
        } else if (role === 'Customer') {
            navigate('/HomeServiceProvider/customer');
        } else {
            navigate('/login');
        }
    };

    return (
        <div id="error-page">
            <div className="error-content">
                <h1 id="error-code">404</h1>
                <h2 id="error-message">Page Not Found</h2>
                <p id="error-desc">
                    Oops! The page you are looking for does not exist or has been moved.
                </p>
                <button id="home-btn" onClick={handleGoHome}>
                    Go Back Home
                </button>
            </div>
        </div>
    );
}