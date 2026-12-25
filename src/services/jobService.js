
import axios from "axios";

const API_URL = "http://localhost:5000/api/jobs";

// Get jobs with filters and pagination
export const getJobs = async (filters = {}) => {
  const response = await axios.get(API_URL, {
    params: filters,
  });

  return response.data;
};

// Get single job
export const getJobById = async (id) => {
  const response = await axios.get(`${API_URL}/${id}`);
  return response.data.job;
};
