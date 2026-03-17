import axios from 'axios';

const API_KEY = import.meta.env.VITE_LASTFM_API_KEY;
const BASE_URL = 'https://ws.audioscrobbler.com/2.0/';

// Function to fetch top tracks from Last.fm API
export const fetchSongs = async () => {
  try {
    if (!API_KEY) {
      throw new Error('Missing VITE_LASTFM_API_KEY in your .env');
    }
    const response = await axios.get(BASE_URL, {
      params: {
        method: 'chart.gettoptracks',  // This method gets top tracks
        api_key: API_KEY,  // Use your API key here
        format: 'json'  // Format of the response (JSON)
      }
    });
    return response.data.tracks.track; // Extract tracks data from the response
  } catch (error) {
    console.error("Error fetching songs from Last.fm:", error);
    return [];  // Return an empty array if the fetch fails
  }
};
