import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { getProviders } from '../javaScript/api.js'; 
import '../css/allproviders.css';

export default function AllProviders() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  
  const [allProviders, setAllProviders] = useState([]); 
  const [filteredProviders, setFilteredProviders] = useState([]); 
  const [searchInfo, setSearchInfo] = useState('Loading...');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Clear search bar when AllProviders page loads
    const searchInput = document.getElementById('search');
    if (searchInput) {
      searchInput.value = '';
    }

    async function fetchData() {
      try {
        const data = await getProviders();
        if (Array.isArray(data)) {
            setAllProviders(data);
        } else {
            console.error("API response is not an array:", data);
            setAllProviders([]);
        }
      } catch (error) {
        console.error("Failed to fetch providers:", error);
        setSearchInfo("Failed to load providers.");
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  useEffect(() => {
    if (loading) return;

    const filterType = searchParams.get('type') || 'category';
    const filterValue = searchParams.get('value') || localStorage.getItem('searchFilterValue') || '';

    if (!filterValue) {
      setFilteredProviders(allProviders);
      setSearchInfo('All Providers');
      return;
    }

    let filtered = [];
    
    if (filterType === 'category') {
      filtered = allProviders.filter(p => 
        p.services && p.services.toLowerCase().includes(filterValue.toLowerCase())
      );
      setSearchInfo(`Results for Category: "${filterValue}"`);
    } 
    else if (filterType === 'service') {
      filtered = allProviders.filter(p => 
        (p.services && p.services.toLowerCase().includes(filterValue.toLowerCase())) ||
        (p.description && p.description.toLowerCase().includes(filterValue.toLowerCase())) ||
        (p.short_description && p.short_description.toLowerCase().includes(filterValue.toLowerCase()))
      );
      setSearchInfo(`Results for Service: "${filterValue}"`);
    }

    setFilteredProviders(filtered);
  }, [searchParams, allProviders, loading]);

  const handleProviderClick = (id) => {
    navigate(`/detailc-provider?id=${id}`);
  };

  const handleBookClick = (e, id) => {
    e.stopPropagation();
    navigate(`/bookProvider?id=${id}`);
  };

  if (loading) return <div id="loading-msg">Loading Providers...</div>;

  return (
    <div id="allproviders-page">
      <div id="allproviders-header">
        <button onClick={() => {
          localStorage.removeItem('searchFilter');
          localStorage.removeItem('searchFilterValue');
          navigate('/HomeServiceProvider/customer');
        }} id="back-to-home-btn">← Back to Home</button>
        <h1>{searchInfo}</h1>
      </div>

      {filteredProviders.length > 0 ? (
        <div id="providers-container">
          {filteredProviders.map((provider) => (
            <div 
              key={provider.id} 
              className="provider-card" 
              onClick={() => handleProviderClick(provider.id)}
            >
              <img src={provider.image || 'https://placehold.co/250x200?text=Provider'} alt={provider.name} />
              <div className="card-info">
                <h3>{provider.name}</h3>
                <span className="card-rating">⭐ {provider.rating || 'New'}</span>
                <p className="card-location">{provider.state || 'Location'}</p>
                <p className="card-desc">{provider.short_description || 'Service provider'}</p>
                <div className="card-actions">
                  <button className="detail-btn">View Details</button>
                  <button 
                    className="book-btn" 
                    onClick={(e) => handleBookClick(e, provider.id)}
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div id="no-results">
          <h2>Service Not Present</h2>
          <p>The service you're looking for is not available right now.</p>
          <p>Please try searching for a different service or contact us for more information.</p>
          <button onClick={() => navigate('/HomeServiceProvider/customer')} id="back-btn">Back to Home</button>
        </div>
      )}
    </div>
  );
}