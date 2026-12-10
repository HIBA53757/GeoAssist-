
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
export async function updateSite(req, res, next) {
    try {
        const { name, address } = req.body;

        const site = await Site.findOne({
            _id: req.params.id,
            client: req.user.id
        });

        if (!site) {
            return res.status(404).json({
                message: "Site not found"
            });
        }
        if (name !== undefined) {
            site.name = name;
        }

        if (address !== undefined) {
            site.address = address;
        }

        await site.save();

        return res.status(200).json({
            message: "Site updated successfully",
            site
        });

    } catch (error) {
        next(error);
    }
}
