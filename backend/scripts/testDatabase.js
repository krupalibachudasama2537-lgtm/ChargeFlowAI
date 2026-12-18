
require("dotenv").config();

const connectDB = require("../src/config/database");

async function testDatabase() {
  try {
    await connectDB();
    console.log("ChargeFlow AI database is ready!");

    process.exit(0);
  } catch (error) {
    console.error("Database test failed:", error.message);
    process.exit(1);
  }
}

testDatabase();
