// Address of the SinaLab back office (Express). Set VITE_API_URL in .env to change it.
export const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:8000').replace(/\/+$/, '');
