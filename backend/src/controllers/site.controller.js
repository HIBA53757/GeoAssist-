
import Site from "../models/site.js";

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
