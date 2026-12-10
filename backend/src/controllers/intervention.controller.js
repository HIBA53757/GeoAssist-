import Intervention from "../models/intervention.js";
import Site from "../models/site.js";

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