const API_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:3000/customer";

// -------- CREATE (Register) --------
export const registerCustomer = async (userData) => {
  const res = await fetch(`${API_URL}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });
  return res.json();
};

// -------- Google Login --------
export const googleLogin = async (idToken) => {
  const res = await fetch(`${API_URL}/google-login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ idToken }),
  });
  return res.json();
};

// -------- READ: Get All Customers --------
export const getCustomers = async () => {
  const res = await fetch(API_URL);
  return res.json();
};

// -------- READ: Get Customer by ID --------
export const getCustomerById = async (id) => {
  const res = await fetch(`${API_URL}/${id}`);
  return res.json();
};

// -------- UPDATE --------
export const updateCustomer = async (id, updatedData) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updatedData),
  });
  return res.json();
};

// -------- DELETE --------
export const deleteCustomer = async (id) => {
  const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  return res.json();
};
