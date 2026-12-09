
import Sector from "../models/sector.js";

export async function getSectors(req, res, next) {
  try {
    const filter = {};

    if (req.query.active !== undefined) {
      if (!["true", "false"].includes(req.query.active)) {
        return res.status(400).json({
          message: "Invalid active filter"
        });
      }

      filter.active = req.query.active === "true";
    }

    const sectors = await Sector.find(filter).sort({ label: 1 });

    return res.status(200).json(sectors);
  } catch (error) {
    next(error);
  }
}
