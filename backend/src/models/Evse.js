
const mongoose = require("mongoose");

const evseSchema = new mongoose.Schema(
  {
    stationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Station",
      required: true
    },

    externalUid: {
      type: String,
      required: true
    },

    status: {
      type: String,
      required: true
    },

    lastUpdatedAt: Date,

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

// An EVSE UID should be unique within its station.
evseSchema.index(
  { stationId: 1, externalUid: 1 },
  { unique: true }
);

module.exports = mongoose.model("Evse", evseSchema);
