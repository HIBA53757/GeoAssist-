import Intervention from "../models/intervention.js";
import Site from "../models/site.js";
import User from "../models/user.js";

export async function createIntervention(req, res, next) {
  try {
    const { title, description, site } = req.body;

    if (!title || !description || !site) {
      return res.status(400).json({
        message: "Title, description and site are required",
      });
    }

    const existingSite = await Site.findOne({
      _id: site,
      client: req.user.id,
    }).populate("sector");

    if (!existingSite) {
      return res.status(404).json({
        message: "Site not found",
      });
    }

    if (!existingSite.sector.active) {
      return res.status(400).json({
        message: "Cannot create an intervention in an inactive sector",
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
          actor: req.user.id,
        },
      ],
    });

    return res.status(201).json({
      message: "Intervention created successfully",
      intervention,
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

    if (!Number.isFinite(radius) || radius < 0.1 || radius > 50) {
      return res.status(400).json({
        message: "Radius must be between 0.1 and 50 km",
      });
    }

    const technician = await User.findById(req.user.id);

    if (!technician) {
      return res.status(404).json({
        message: "Technician not found",
      });
    }

    if (!technician.availability) {
      return res.status(409).json({
        message: "You must be available to search",
      });
    }

    if (
      !technician.location ||
      !technician.location.coordinates ||
      technician.location.coordinates.length !== 2
    ) {
      return res.status(409).json({
        message: "You must update your position first",
      });
    }

    const activeIntervention = await Intervention.findOne({
      technician: technician._id,
      status: { $in: ["affectee", "en_cours"] },
    });

    if (activeIntervention) {
      return res.status(409).json({
        message: "You already have an active intervention",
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
            technician: null,
          },
        },
      },

      { $limit: 5 },

      {
        $lookup: {
          from: "sites",
          localField: "site",
          foreignField: "_id",
          as: "site",
        },
      },
      { $unwind: "$site" },

      {
        $lookup: {
          from: "sectors",
          localField: "sector",
          foreignField: "_id",
          as: "sector",
        },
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
            $divide: ["$distance", 1000],
          },
        },
      },
    ]);

    return res.status(200).json({
      count: interventions.length,
      interventions,
    });
  } catch (error) {
    next(error);
  }
}
export async function claimIntervention(req, res, next) {
    try {
        const { id } = req.params;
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

        if (technician.availability !== true) {
            return res.status(409).json({
                message: "You must be available"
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

        const existingIntervention = await Intervention.findById(id);

        if (!existingIntervention) {
            return res.status(404).json({
                message: "Intervention not found"
            });
        }

        if (
            existingIntervention.status !== "a_prendre_en_charge" ||
            existingIntervention.technician
        ) {
            return res.status(409).json({
                message: "Intervention is already assigned"
            });
        }

        const nearbyInterventions = await Intervention.aggregate([
            {
                $geoNear: {
                    near: technician.location,
                    key: "location",
                    distanceField: "distance",
                    maxDistance: radius * 1000,
                    spherical: true,
                    query: {
                        _id: existingIntervention._id,
                        status: "a_prendre_en_charge",
                        technician: null
                    }
                }
            }
        ]);

        if (nearbyInterventions.length === 0) {
            return res.status(409).json({
                message: "Intervention is outside your search radius"
            });
        }

        const intervention = await Intervention.findOneAndUpdate(
            {
                _id: existingIntervention._id,
                status: "a_prendre_en_charge",
                technician: null
            },
            {
                $set: {
                    technician: technician._id,
                    status: "affectee"
                },
                $push: {
                    history: {
                        status: "affectee",
                        actor: technician._id,
                        date: new Date()
                    }
                }
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!intervention) {
            return res.status(409).json({
                message: "This intervention has already been claimed"
            });
        }

        return res.status(200).json({
            message: "Intervention assigned successfully",
            intervention
        });

    } catch (error) {
        next(error);
    }
}
export async function updateInterventionStatus(req, res, next) {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!["en_cours", "terminee"].includes(status)) {
            return res.status(400).json({
                message: "Invalid status"
            });
        }

        const intervention = await Intervention.findById(id);

        if (!intervention) {
            return res.status(404).json({
                message: "Intervention not found"
            });
        }

        if (
            !intervention.technician ||
            intervention.technician.toString() !== req.user.id
        ) {
            return res.status(403).json({
                message: "You are not assigned to this intervention"
            });
        }

        if (
            intervention.status === "affectee" &&
            status === "en_cours"
        ) {
            intervention.status = "en_cours";
        } 
        else if (
            intervention.status === "en_cours" &&
            status === "terminee"
        ) {
            intervention.status = "terminee";
            intervention.closedAt = new Date();
        } 
        else {
            return res.status(409).json({
                message: "Invalid status transition"
            });
        }

        intervention.history.push({
            status: status,
            actor: req.user.id,
            date: new Date()
        });

        await intervention.save();

        return res.status(200).json({
            message: "Intervention status updated successfully",
            intervention
        });

    } catch (error) {
        next(error);
    }
}
export async function getInterventionById(req, res, next) {
    try {
        const { id } = req.params;

        const intervention = await Intervention.findById(id)
            .populate("client", "name email")
            .populate("technician", "name email")
            .populate("site", "name address")
            .populate("sector", "code label");

        if (!intervention) {
            return res.status(404).json({
                message: "Intervention not found"
            });
        }

        const isClient =
            intervention.client._id.toString() === req.user.id;

        const isTechnician =
            intervention.technician &&
            intervention.technician._id.toString() === req.user.id;

        if (!isClient && !isTechnician) {
            return res.status(403).json({
                message: "You are not allowed to view this intervention"
            });
        }
        return res.status(200).json({
            intervention
        });

    } catch (error) {
        next(error);
    }
}