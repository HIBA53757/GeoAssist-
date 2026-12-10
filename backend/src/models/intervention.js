import mongoose from "mongoose";

const interventionSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            required: true,
            trim: true
        },

        client: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        site: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Site",
            required: true
        },

        sector: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Sector",
            required: true
        },

        technician: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            default: null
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
        },

        status: {
            type: String,
            enum: [
                "a_prendre_en_charge",
                "affectee",
                "en_cours",
                "terminee"
            ],
            default: "a_prendre_en_charge",
            required: true
        },

        closedAt: {
            type: Date,
            default: null
        },

        history: [
            {
                status: {
                    type: String,
                    enum: [
                        "a_prendre_en_charge",
                        "affectee",
                        "en_cours",
                        "terminee"
                    ],
                    required: true
                },
                actor: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: "User",
                    required: true
                },
                date: {
                    type: Date,
                    default: Date.now
                }
            }
        ],

        notes: [
            {
                text: {
                    type: String,
                    required: true,
                    trim: true,
                    minlength: 1,
                    maxlength: 1000
                },
                author: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: "User",
                    required: true
                },
                date: {
                    type: Date,
                    default: Date.now
                }
            }
        ]
    },
    { timestamps: true }
);

interventionSchema.index({ location: "2dsphere" });

const Intervention = mongoose.model("Intervention", interventionSchema);

export default Intervention;