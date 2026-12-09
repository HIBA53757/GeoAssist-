
import mongoose from "mongoose";

const siteSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        address: {
            type: String,
            required: true,
            trim: true
        },

        client: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        sector: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Sector",
            required: true
        },

        location: {
            type: {
                type: String,
                enum: ["Point"],
                required: true
            },
            coordinates: {
                type: [Number],
                required: true,
                validate: {
                    validator: function (coordinates) {
                        return (
                            coordinates.length === 2 &&
                            coordinates[0] >= -180 &&
                            coordinates[0] <= 180 &&
                            coordinates[1] >= -90 &&
                            coordinates[1] <= 90
                        );
                    },
                    message: "Invalid GeoJSON coordinates"
                }
            }
        }
    },
    {
        timestamps: true
    }
);

const Site = mongoose.model("Site", siteSchema);

export default Site;
