import axios from "axios";

const BASE_URL = import.meta.env.VITE_REACT_API_URL; // Domain endpoint api kita

const apiClient = axios.create({
  baseURL: BASE_URL,
});

// Fungsi untuk mengecek apakah error axios
export const isAxiosError = axios.isAxiosError;

export default apiClient;
