
const OCPI_CONFIG = require("../config/ocpi");

async function fetchStations() {
  try {
    const url = new URL(OCPI_CONFIG.API_URL);

    url.searchParams.set("offset", OCPI_CONFIG.DEFAULT_OFFSET);
    url.searchParams.set("limit", OCPI_CONFIG.DEFAULT_LIMIT);

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const result = await response.json();

    if (result.status_code !== 1000) {
      throw new Error("OCPI API returned an unsuccessful response");
    }

    console.log(`Fetched ${result.data.length} stations`);

    return result.data;

  } catch (error) {
    console.error("OCPI Fetch Error:", error.message);
    throw error;
  }
}

module.exports = { fetchStations };
