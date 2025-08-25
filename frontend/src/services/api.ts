import { CasinoContent } from 'types/casino';

const API_BASE_URL = 'http://localhost:5001/api';

export const fetchCasinoContent = async (): Promise<CasinoContent> => {
  try {
    const response = await fetch(`${API_BASE_URL}/content`);
    if (!response.ok) {
      throw new Error(`Request failed with status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error loading casino content:', error);
    throw error;
  }
};