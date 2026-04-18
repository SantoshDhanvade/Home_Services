import '../../css/customerDashBord.css';
import { useRef, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom'; 
import { getProviders, getCustomerById } from '../../javaScript/api.js'; 
import { getSortedProviders, incrementService } from '../../javaScript/popular.js'; 

export default function CustomerDashBord() {
  const [filter, setFilter] = useState(null);
  const [allProviders, setAllProviders] = useState([]); 
  const [groupedList, setGroupedList] = useState([]); 
  const [loading, setLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const providersData = await getProviders();
        if (Array.isArray(providersData)) {
            setAllProviders(providersData);
        } else {
            setAllProviders([]);
        }

        const userId = localStorage.getItem('userId');
        const role = localStorage.getItem('role');
        if (userId && role === 'Customer') {
            const userData = await getCustomerById(userId);
            setCurrentUser(userData);
        }
      } catch (error) {
        console.error("Failed to fetch data:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  useEffect(() => {
    setFilter(null);
  }, []);

  useEffect(() => {
    if (allProviders.length === 0) { setGroupedList([]); return; }

    const providersByService = {};
    
    allProviders.forEach((p) => {
      let services = [];
      if (p.services) {
          try {
              services = JSON.parse(p.services);
              if (!Array.isArray(services)) services = [p.services];
          } catch (e) { services = [p.services]; }
      } else {
          services = ["Other Services"];
      }

      services.forEach(serviceName => {
        if (filter?.type === 'service' && serviceName !== filter.value) return;
        
        const category = "General"; 
        if (!providersByService[serviceName]) {
            providersByService[serviceName] = { service: serviceName, category, providers: [] };
        }
        const pClone = { ...p, primaryService: serviceName };
        providersByService[serviceName].providers.push(pClone);
      });
    });

    Object.values(providersByService).forEach(group => {
        group.providers.sort((a, b) => {
            if (currentUser) {
                const getScore = (prov) => {
                    if (prov.taluka?.toLowerCase() === currentUser.taluka?.toLowerCase()) return 3;
                    if (prov.district?.toLowerCase() === currentUser.district?.toLowerCase()) return 2;
                    if (prov.state?.toLowerCase() === currentUser.state?.toLowerCase()) return 1;
                    return 0;
                };

                const aScore = getScore(a);
                const bScore = getScore(b);
                
                if (aScore !== bScore) return bScore - aScore; 
            }
            return (b.rating || 0) - (a.rating || 0);
        });
    });

    const popularityOrder = getSortedProviders(); 
    const finalOrderedList = [];
    
    popularityOrder.forEach(item => {
        if (providersByService[item.service]) {
            finalOrderedList.push(providersByService[item.service]);
            delete providersByService[item.service]; 
        }
    });
    Object.keys(providersByService).forEach(key => finalOrderedList.push(providersByService[key]));
    
    setGroupedList(finalOrderedList);

  }, [allProviders, filter, currentUser]);

  if (loading) return <div style={{padding:'40px', textAlign:'center', color:'#fff'}}>Loading...</div>;

  return (
    <div id="customerd">
      {groupedList.length === 0 && <p id="empty" style={{textAlign:'center', color:'#888'}}>No providers found.</p>}
      
      {groupedList.map((group) => (
        <ServiceSection key={group.service} service={group.service} category={group.category} providers={group.providers} />
      ))}
    </div>
  );
}

function ServiceSection({ service, category, providers = [] }) {
  const rowRef = useRef(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);

  useEffect(() => {
    const el = rowRef.current;
    if (!el) return;
    const update = () => {
      setCanLeft(el.scrollLeft > 5);
      setCanRight(el.scrollWidth - el.clientWidth - el.scrollLeft > 5);
    };
    update();
    el.addEventListener('scroll', update);
    window.addEventListener('resize', update);
    return () => { el.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, [providers]);

  const scrollBy = (dir) => {
    const el = rowRef.current;
    if (el) el.scrollBy({ left: Math.round(el.clientWidth * 0.8) * dir, behavior: 'smooth' });
  };

  return (
    <section id="ServiceSection">
      <div id="ServiceHeader">
        <h3 id="CategoryTitle">{service}</h3>
        <div id="ArrowButtons" className={canLeft || canRight ? 'show' : ''}>
          <button id="ScrollLeft" onClick={() => scrollBy(-1)} disabled={!canLeft}>&lsaquo;</button>
          <button id="ScrollRight" onClick={() => scrollBy(1)} disabled={!canRight}>&rsaquo;</button>
        </div>
      </div>
      <div id="ProvidersRow" ref={rowRef} tabIndex={0}>
        {providers.map((p, idx) => <ProviderCard key={(p.id || p.ID) + idx} provider={p} />)}
      </div>
    </section>
  );
}

function ProviderCard({ provider }) {
  const navigate = useNavigate();
  const { id, name, short_description, description, rating, image, primaryService, taluka } = provider || {};

  const trackAndNavigate = (path) => {
    incrementService(primaryService);
    navigate(path);
  };

  return (
    <div id="ProviderCard" onClick={() => trackAndNavigate(`/HomeServiceProvider/customer/detailc-provider?id=${id}`)} style={{ cursor: 'pointer' }}>
      <div id="ProviderThumb">
        <img src={image || 'https://placehold.co/220x120?text=Provider'} alt={name} />
      </div>
      <div id="ProviderBody">
        <h3 id="ProviderName">{name}</h3>
        <small style={{color:'#4caf50', display:'block', marginBottom:'5px'}}>{taluka || 'Location'}</small> 
        <p id="ProviderDetail">{short_description || description || 'No description available'}</p>
        <div id="ProviderMeta">⭐ {rating ?? 'New'}</div>
        
        <div id="CardActions">
            <button id="DetailBtn" onClick={(e) => { e.stopPropagation(); trackAndNavigate(`/HomeServiceProvider/customer/detailc-provider?id=${id}`); }}>Detail</button>
            <button id="BookBtn" onClick={(e) => { e.stopPropagation(); trackAndNavigate(`/HomeServiceProvider/customer/bookProvider/${id}`); }}>Book</button>
        </div>
      </div>
    </div>
  );
}