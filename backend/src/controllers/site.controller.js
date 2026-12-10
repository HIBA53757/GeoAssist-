
import Site from "../models/site.js";
import Sector from "../models/sector.js";

export async function getSites(req, res, next) {
    try {
        const sites = await Site.find({
            client: req.user.id
        })
        .populate("sector", "code label active")
        .sort({ createdAt: -1 });

        return res.status(200).json(sites);

    } catch (error) {
        next(error);
    }
}
export async function createSite(req, res, next) {
    try {
        const { name, address, sector, location } = req.body;

        if (!name || !address || !sector || !location) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const existingSector = await Sector.findById(sector);

        if (!existingSector || !existingSector.active) {
            return res.status(400).json({
                message: "Invalid or inactive sector"
            });
        }

        const site = await Site.create({
            name,
            address,
            sector,
            location,
            client: req.user.id
        });

        return res.status(201).json({
            message: "Site created successfully",
            site
        });

    } catch (error) {
        next(error);
    }
}

