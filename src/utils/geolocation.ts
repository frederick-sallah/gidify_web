import axios from "axios";

interface GeolocationData {
  country_code: string;
  // other fields like city, country_name, etc.
}

export const getCountryCodeFromIP = async (): Promise<string | null> => {
  try {
    // This API returns the user's location based on their IP address
    const response = await axios.get<GeolocationData>(
      "https://geolocation-db.com/json/",
    );
    // The API returns a two-digit country code (e.g., "US", "GB")
    return response.data.country_code || null;
  } catch (error) {
    console.error("Error fetching geolocation data:", error);
    return null;
  }
};
