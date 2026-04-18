import '../../css/nav.css';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import homeServices from '../../javaScript/services';
import Account from './Account'; 

export default function Nav() {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [highlightIndex, setHighlightIndex] = useState(-1);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showAccount, setShowAccount] = useState(false);
  
  const navigate = useNavigate();
  const location = useLocation();

  const allServices = Object.values(homeServices).flat();
  const allCategories = Object.keys(homeServices);

  useEffect(() => {
    const userRole = localStorage.getItem('role');
    setIsLoggedIn(!!userRole);
  }, [location]);

  const handleLogout = () => {
    localStorage.clear();
    setIsLoggedIn(false);
    setShowAccount(false);
    navigate('/login');
  };

  const buildCandidates = () => {
    const serviceObjs = allServices.map(s => ({ type: 'service', label: s, value: s }));
    return serviceObjs;
  };

  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    if (value.trim() === "") {
      // Show all services when search box is empty (no limit)
      const candidates = buildCandidates();
      setSuggestions(candidates);
      setHighlightIndex(-1);
      return;
    }
    const candidates = buildCandidates();
    const filtered = candidates.filter(item =>
      item.label.toLowerCase().includes(value.toLowerCase())
    );
    setSuggestions(filtered.slice(0, 6));
    setHighlightIndex(-1);
  };

  const handleSelect = (item) => {
    setQuery(item.label);
    setSuggestions([]);
    setHighlightIndex(-1);
    try {
      localStorage.setItem('searchFilter', JSON.stringify({ type: item.type, value: item.value }));
      localStorage.setItem('searchFilterValue', item.value);
    } catch (err) {}
    window.dispatchEvent(new CustomEvent('search-filter-changed', { detail: { type: item.type, value: item.value } }));
    
    // Clear search input after navigating
    setTimeout(() => {
      const searchInput = document.getElementById('search');
      if (searchInput) {
        searchInput.value = '';
        setQuery('');
      }
    }, 100);
    
    // NAVIGATE TO CORRECT SEARCH PATH
    navigate(`/HomeServiceProvider/customer/allproviders?type=${item.type}&value=${encodeURIComponent(item.value)}`);
  };

  const handleKeyDown = (e) => {
    if (suggestions.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightIndex((prev) => prev < suggestions.length - 1 ? prev + 1 : 0);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightIndex((prev) => prev > 0 ? prev - 1 : suggestions.length - 1);
    } else if (e.key === "Enter") {
      e.preventDefault();
      const idx = highlightIndex >= 0 ? highlightIndex : 0;
      handleSelect(suggestions[idx]);
    }
  };

  const handleFocus = () => {
    if (query.trim() === "") {
      const candidates = buildCandidates();
      setSuggestions(candidates);
      setHighlightIndex(-1);
    }
  };

  return (
    <>
      <nav>
        <Link to="/HomeServiceProvider/customer" id="homeservice" style={{textDecoration:'none', color:'inherit'}}>
          Home Service Provider
        </Link>

        <div className="search-container">
          <input
            type="search"
            id='search'
            placeholder="search service"
            value={query}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            onFocus={handleFocus}
            autoComplete="off"
          />
          {suggestions.length > 0 && (
            <ul className="suggestions">
              {suggestions.map((item, idx) => (
                <li
                  key={idx}
                  className={highlightIndex === idx ? "highlight" : ""}
                  onClick={() => handleSelect(item)}
                >
                  {item.label}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="nav-links">
          <Link to={'/HomeServiceProvider/customer/feedback'}>Feedback</Link>
          <Link to={'/HomeServiceProvider/customer/about'}>About</Link>
          
          {/* Conditionally render links based on auth status */}
          {isLoggedIn ? (
            <>
              <Link to="#" onClick={(e) => { e.preventDefault(); setShowAccount(true); }}>Account</Link>
              <Link to="#" onClick={(e) => { e.preventDefault(); handleLogout(); }} className='logout-btn'>Logout</Link>
            </>
          ) : (
            <>
              <Link to={'/register'}>Register</Link>
              <Link to={'/login'}>Login</Link>
            </>
          )}
        </div>
      </nav>

      {showAccount && (
        <div className="account-overlay" onClick={() => setShowAccount(false)}>
           <div onClick={(e) => e.stopPropagation()}>
              <Account onClose={() => setShowAccount(false)} />
           </div>
        </div>
      )}
    </>
  );
}