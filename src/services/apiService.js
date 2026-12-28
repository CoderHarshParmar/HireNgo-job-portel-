import axios from "axios";

const API_BASE = "http://localhost:5000/api";

// Shared SDG options (1 - 17)
export const SDG_OPTIONS = [
  "No Poverty",
  "Zero Hunger",
  "Good Health",
  "Quality Education",
  "Gender Equality",
  "Clean Water",
  "Clean Energy",
  "Decent Work",
  "Industry & Innovation",
  "Reduced Inequalities",
  "Sustainable Cities",
  "Responsible Consumption",
  "Climate Action",
  "Life Below Water",
  "Life on Land",
  "Peace & Justice",
  "Partnerships",
];

// Internships
export const getInternships = async (filters = {}) => {
  const response = await axios.get(`${API_BASE}/internships`, {
    params: filters,
  });
  return response.data;
};

// Fellowships
export const getFellowships = async (filters = {}) => {
  const response = await axios.get(`${API_BASE}/fellowships`, {
    params: filters,
  });
  return response.data;
};

// NGOs
export const getNGOs = async (filters = {}) => {
  const response = await axios.get(`${API_BASE}/ngos`, {
    params: filters,
  });
  return response.data;
};

export const getNGOById = async (id) => {
  const response = await axios.get(`${API_BASE}/ngos/${id}`);
  return response.data.ngo;
};

// FAQs
export const getFAQs = async (filters = {}) => {
  const response = await axios.get(`${API_BASE}/faqs`, {
    params: filters,
  });
  return response.data;
};

// Contact Form
export const submitContactMessage = async (payload) => {
  const response = await axios.post(`${API_BASE}/contact`, payload);
  return response.data;
};
