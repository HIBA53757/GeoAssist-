import Intervention from "../models/intervention.js";
import Site from "../models/site.js";
import User from "../models/user.js";

export async function createIntervention(req, res, next) {
    try {
        const { title, description, site } = req.body;

        if (!title || !description || !site) {
            return res.status(400).json({
                message: "Title, description and site are required"
            });
        }

        const existingSite = await Site.findOne({
            _id: site,
            client: req.user.id
        }).populate("sector");

        if (!existingSite) {
            return res.status(404).json({
                message: "Site not found"
            });
        }

        if (!existingSite.sector.active) {
            return res.status(400).json({
                message: "Cannot create an intervention in an inactive sector"
            });
        }
        const intervention = await Intervention.create({
            title,
            description,
            client: req.user.id,
            site: existingSite._id,
            sector: existingSite.sector._id,
            location: existingSite.location,

            history: [
                {
                    status: "a_prendre_en_charge",
                    actor: req.user.id
                }
            ]
        });

        return res.status(201).json({
            message: "Intervention created successfully",
            intervention
        });

    } catch (error) {
        next(error);
    }
}
export async function getInterventions(req, res, next) {
    try {
        const filter = {};

        if (req.user.role === "client") {
            filter.client = req.user.id;
        } else if (req.user.role === "technicien") {
            filter.technician = req.user.id;
        }

        if (req.query.status !== undefined) {
            filter.status = req.query.status;
        }

        if (req.query.sector !== undefined) {
            filter.sector = req.query.sector;
        }
        const interventions = await Intervention.find(filter)
            .populate("site", "name address")
            .populate("sector", "code label")
            .populate("technician", "name email")
            .sort({ createdAt: -1 });

        return res.status(200).json(interventions);

    } catch (error) {
        next(error);
    }
}
export async function getNearbyInterventions(req, res, next) {
    try {
        const radius = Number(req.query.radius);

        if (
            !Number.isFinite(radius) ||
            radius < 0.1 ||
            radius > 50
        ) {
            return res.status(400).json({
                message: "Radius must be between 0.1 and 50 km"
            });
        }

        const technician = await User.findById(req.user.id);

        if (!technician) {
            return res.status(404).json({
                message: "Technician not found"
            });
        }

        if (!technician.availability) {
            return res.status(409).json({
                message: "You must be available to search"
            });
        }

        if (
            !technician.location ||
            !technician.location.coordinates ||
            technician.location.coordinates.length !== 2
        ) {
            return res.status(409).json({
                message: "You must update your position first"
            });
        }

        const activeIntervention = await Intervention.findOne({
            technician: technician._id,
            status: { $in: ["affectee", "en_cours"] }
        });

        if (activeIntervention) {
            return res.status(409).json({
                message: "You already have an active intervention"
            });
        }

        const interventions = await Intervention.aggregate([
            {
                $geoNear: {
                    near: technician.location,
                    key: "location",
                    distanceField: "distance",
                    maxDistance: radius * 1000,
                    spherical: true,
                    query: {
                        status: "a_prendre_en_charge",
                        technician: null
                    }
                }
            },

            { $limit: 5 },

            {
                $lookup: {
                    from: "sites",
                    localField: "site",
                    foreignField: "_id",
                    as: "site"
                }
            },
            { $unwind: "$site" },

            {
                $lookup: {
                    from: "sectors",
                    localField: "sector",
                    foreignField: "_id",
                    as: "sector"
                }
            },
            { $unwind: "$sector" },

            {
                $project: {
                    _id: 1,
                    title: 1,
                    description: 1,
                    status: 1,
                    "site.name": 1,
                    "site.address": 1,
                    "sector.code": 1,
                    "sector.label": 1,
                    distanceKm: {
                        $divide: ["$distance", 1000]
                    }
                }
            }
        ]);

        return res.status(200).json({
            count: interventions.length,
            interventions
        });

    } catch (error) {
        next(error);
    }
}
