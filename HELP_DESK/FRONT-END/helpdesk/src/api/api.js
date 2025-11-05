// Import Axios for making HTTP requests
import axios from 'axios';


// ======================= AXIOS INSTANCE ============================
// Create an Axios instance with a default base URL
const API = axios.create({
  baseURL: 'http://localhost:5000/api/admin', // Base URL for backend admin routes
});


// Export the Axios instance for use in API calls
export default API;
