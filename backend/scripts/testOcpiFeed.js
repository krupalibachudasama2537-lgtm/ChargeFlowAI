
const API_URL =
  "https://api.vdyut.in/ocpi/2.2.1/locations?offset=0&limit=100";

async function inspectChargingFeed() {
  try {
    console.log("Connecting to EV charging network...");

    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const result = await response.json();

    if (result.status_code !== 1000) {
      throw new Error("OCPI returned an unsuccessful response");
    }

    const stations = result.data || [];

    const connectors = stations.flatMap(station =>
      (station.evses || []).map(evse => ({
        station: station.name,
        city: station.city,
        evseId: evse.uid,
        status: evse.status,
        powerKW: (evse.connectors || []).map(
          connector => connector.max_electric_power / 1000
        )
      }))
    );

    console.log("\nTOTAL STATIONS:", stations.length);
    console.log("TOTAL EVSES:", connectors.length);

    console.table(connectors);

    const statusCounts = connectors.reduce((acc, item) => {
      acc[item.status] = (acc[item.status] || 0) + 1;
      return acc;
    }, {});

    console.log("\nCONNECTOR STATUS SUMMARY:");
    console.table(statusCounts);

  } catch (error) {
    console.error("Feed inspection failed:", error.message);
  }
}

inspectChargingFeed();
