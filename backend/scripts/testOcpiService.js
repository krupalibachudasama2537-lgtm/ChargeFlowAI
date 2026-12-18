
const { fetchStations } = require("../src/services/ocpiService");

async function test() {
  try {
    const stations = await fetchStations();

    console.log("\nStation names:");

    stations.forEach((station) => {
      console.log("-", station.name);
    });

  } catch (error) {
    console.error(error.message);
  }
}

test();
