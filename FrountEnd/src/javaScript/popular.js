import homeServices from './services.js';

const servicePopularity = {};

if (homeServices) {
    Object.keys(homeServices).forEach(category => {
        homeServices[category].forEach(service => {
            servicePopularity[service] = 0;
        });
    });
}

export function incrementService(serviceName) {
  if (servicePopularity[serviceName] !== undefined) {
    servicePopularity[serviceName]++;
    if (servicePopularity[serviceName] >= 1000) 
      normalizeCounts();
    else if (servicePopularity[serviceName] >0 && servicePopularity[serviceName] % 100 === 0)
    servicePopularity[serviceName] = 1;
  }
}

function normalizeCounts() {
  Object.keys(servicePopularity).forEach(service => {
    servicePopularity[service] = Math.floor(servicePopularity[service] / 100);
  });
}

export function getSortedProviders() {
  const serviceToCategory = {};
  
  if (homeServices) {
      Object.entries(homeServices).forEach(([category, services]) => {
        services.forEach(service => {
          serviceToCategory[service] = category;
        });
      });
  }

  return Object.entries(servicePopularity)
    .sort((a, b) => b[1] - a[1])
    .map(([service, count]) => ({
      service,
      count,
      category: serviceToCategory[service] || "General"
    }));
}