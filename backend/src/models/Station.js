
const mongoose = require("mongoose");

const stationSchema = new mongoose.Schema(
  {
    externalId: {
      type: String,
      required: true,
      unique: true
    },

    name: {
      type: String,
      required: true
    },

    city: String,

    country: String,

    operator: String,

    location: {
      type: {
        type: String,
        enum: ["Point"],
        default: "Point"
      },
      coordinates: {
        type: [Number],
        required: true
      }
    },

    source: {
      type: String,
      enum: ["live_api", "operator", "simulated"],
      required: true
    },

    lastUpdatedAt: Date
  },
  {
    timestamps: true
  }
);

// GeoJSON coordinates must be [longitude, latitude]
stationSchema.index({ location: "2dsphere" });

module.exports = mongoose.model("Station", stationSchema);
