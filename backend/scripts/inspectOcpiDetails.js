
const API_URL =
  "https://api.vdyut.in/ocpi/2.2.1/locations?offset=0&limit=100";

async function inspectDetails() {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const result = await response.json();

    if (result.status_code !== 1000) {
      throw new Error("OCPI API request unsuccessful");
    }

    const stations = result.data || [];

    for (const station of stations) {
      console.log("\n========== STATION ==========");

      console.log({
        id: station.id,
        name: station.name,
        city: station.city,
        country: station.country,
        operator: station.operator?.name,
        coordinates: station.coordinates,
        lastUpdated: station.last_updated
      });

      for (const evse of station.evses || []) {
        console.log("\n--- EVSE ---");

        console.log({
          uid: evse.uid,
          status: evse.status,
          lastUpdated: evse.last_updated
        });

        for (const connector of evse.connectors || []) {
          console.log("\n--- CONNECTOR ---");

          console.log({
            id: connector.id,
            standard: connector.standard,
            format: connector.format,
            powerType: connector.power_type,
            maxVoltage: connector.max_voltage,
            maxAmperage: connector.max_amperage,
            maxPowerKW: connector.max_electric_power
              ? connector.max_electric_power / 1000
              : null
          });
        }
      }
    }

    console.log("\n========== SUMMARY ==========");

    const totalEVSEs = stations.reduce(
      (sum, s) => sum + (s.evses || []).length,
      0
    );

    const totalConnectors = stations.reduce(
      (sum, s) =>
        sum + (s.evses || []).reduce(
          (count, e) => count + (e.connectors || []).length,
          0
        ),
      0
    );

    console.log({
      totalStations: stations.length,
      totalEVSEs,
      totalConnectors
    });

  } catch (error) {
    console.error("Inspection error:", error.message);
  }
}

inspectDetails();
