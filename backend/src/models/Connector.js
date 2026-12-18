
const mongoose = require("mongoose");

const connectorSchema = new mongoose.Schema(
  {
    evseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Evse",
      required: true
    },

    externalId: {
      type: String,
      required: true
    },

    standard: String,

    format: String,

    powerType: String,

    maxVoltage: Number,

    maxAmperage: Number,

    maxPowerKW: Number,

    source: {
      type: String,
      enum: ["live_api", "operator", "simulated"],
      required: true
    }
  },
  {
    timestamps: true
  }
);

// Connector ID is unique within its EVSE.
connectorSchema.index(
  { evseId: 1, externalId: 1 },
  { unique: true }
);

module.exports = mongoose.model("Connector", connectorSchema);
