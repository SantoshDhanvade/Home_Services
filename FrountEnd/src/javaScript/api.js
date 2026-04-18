const BASE_URL = "http://localhost:8080"; 

async function sendRequest(url, method, data) {
  const isFormData = data instanceof FormData;
  const headers = isFormData ? {} : { "Content-Type": "application/json" };
  const body = isFormData ? data : JSON.stringify(data);

  const options = { method, headers };
  if (method !== "GET" && method !== "DELETE") {
    options.body = body;
  }

  const res = await fetch(url, options);

  if (!res.ok) {
    let errData;
    let errMsg = `Error ${res.status}`;

    try {
      errData = await res.json(); 
      
      if (typeof errData === 'string') 
        errMsg = errData;
      else if (errData.error) 
        errMsg = errData.error; 
      else if (errData.message) 
        errMsg = errData.message; 
      else if (errData.detail) 
        errMsg = errData.detail; 
      else
        errMsg = JSON.stringify(errData);
      
    } catch {
      errMsg = await res.text();
    }
    
    if (res.status === 403) throw new Error("Access Denied: Account suspended.");
    throw new Error(errMsg);
  }

  const contentType = res.headers.get("content-type");
  if (contentType && contentType.includes("application/json")) {
    return res.json();
  }
  return res.text();
}

export async function getProviders() {
  return (await fetch(`${BASE_URL}/providers`)).json();
}
export async function getProviderById(id) {
  return (await fetch(`${BASE_URL}/providers/${id}`)).json();
}
export async function getCustomerById(id) {
  return (await fetch(`${BASE_URL}/customers/${id}`)).json();
}

export async function registerProvider(data) {
  return sendRequest(`${BASE_URL}/providers`, "POST", data);
}
export async function registerCustomer(data) {
  return sendRequest(`${BASE_URL}/customers`, "POST", data);
}
export async function login(creds) {
  return sendRequest(`${BASE_URL}/login`, "POST", creds);
}

// ======== EMAIL VERIFICATION & OTP ========
export async function verifyEmail(email, otp) {
  return sendRequest(`${BASE_URL}/verify-email`, "POST", { email, otp });
}
export async function resendVerificationOTP(email) {
  return sendRequest(`${BASE_URL}/resend-verification-otp`, "POST", { email });
}
export async function forgotPassword(email) {
  return sendRequest(`${BASE_URL}/forgot-password`, "POST", { email });
}
export async function resetPasswordWithOTP(email, otp, newPassword) {
  return sendRequest(`${BASE_URL}/reset-password-with-otp`, "POST", { email, otp, newPassword });
}

export async function resetPassword(email, role) {
  return sendRequest(`${BASE_URL}/reset-password`, "POST", { email, role });
}

export async function toggleProviderStatus(id, active) {
  return sendRequest(`${BASE_URL}/providers/${id}/status`, "PUT", { active });
}
export async function updateProviderDetails(id, details) {
  return sendRequest(`${BASE_URL}/providers/${id}/details`, "PUT", details);
}
export async function deleteProvider(id) {
  return (await fetch(`${BASE_URL}/providers/${id}`, { method: "DELETE" })).ok;
}

export async function deleteCustomer(id) {
  return (await fetch(`${BASE_URL}/customers/${id}`, { method: "DELETE" })).ok;
}
export async function changeCustomerPassword(id, pass) {
  return sendRequest(`${BASE_URL}/customers/${id}/password`, "PUT", { password: pass });
}
export async function getCustomerBookings(customerId) {
  return (await fetch(`${BASE_URL}/customers/${customerId}/bookings`)).json();
}
export async function getCustomerReviews(customerId) {
  return (await fetch(`${BASE_URL}/customers/${customerId}/reviews`)).json();
}

export async function getBookings(providerId) {
  return (await fetch(`${BASE_URL}/providers/${providerId}/bookings`)).json();
}
export async function getBookingById(id) {
  return (await fetch(`${BASE_URL}/bookings/${id}`)).json();
}
export async function bookProvider(id, data) {
  return sendRequest(`${BASE_URL}/providers/${id}/bookings`, "POST", data);
}
export async function updateBookingStatus(id, status) {
  return sendRequest(`${BASE_URL}/bookings/${id}/status`, "PUT", { status });
}

export async function postReview(providerId, formData) {
  const res = await fetch(`${BASE_URL}/providers/${providerId}/reviews`, {
    method: "POST",
    body: formData
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}
export async function getReviews(providerId) {
  const res = await fetch(`${BASE_URL}/providers/${providerId}/reviews`);
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}
export async function deleteReview(id) {
  return sendRequest(`${BASE_URL}/reviews/${id}`, "DELETE", {});
}

export async function postFeedback(data) {
  return sendRequest(`${BASE_URL}/feedback`, "POST", data);
}
