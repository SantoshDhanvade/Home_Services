const BASE_URL = "http://localhost:8080"; 

async function request(endpoint, method = "GET", body = null) {
  const options = {
    method,
    headers: { "Content-Type": "application/json" },
  };
  if (body) options.body = JSON.stringify(body);

  const response = await fetch(`${BASE_URL}${endpoint}`, options);
  if (!response.ok) throw new Error(`Error ${response.status}`);
  return await response.json();
}

// -------------------- ADMIN LOGIN --------------------
export async function adminLogin(userId, password) {
  return await request("/admin/login", "POST", { userId, password });
}

// -------------------- CUSTOMERS --------------------
export async function getAllCustomers() {
  return await request("/admin/customers");
}

export async function suspendCustomer(id) {
  return await request(`/admin/customers/${id}/suspend`, "POST");
}

export async function deleteCustomer(id) {
  return await request(`/admin/customers/${id}/delete`, "POST");
}

// -------------------- PROVIDERS --------------------
export async function getAllProviders() {
  return await request("/admin/providers");
}

export async function suspendProvider(id) {
  return await request(`/admin/providers/${id}/suspend`, "POST");
}

export async function deleteProvider(id) {
  return await request(`/admin/providers/${id}/delete`, "POST");
}

// -------------------- FEEDBACKS --------------------
export async function getAllFeedbacks() {
  return await request("/admin/feedbacks");
}

export async function solveFeedback(id) {
  return await request(`/admin/feedbacks/${id}/solve`, "POST");
}


