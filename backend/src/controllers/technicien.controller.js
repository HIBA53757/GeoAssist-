import User from "../models/user.js";

export async function updateMyPosition(req, res, next) {
  try {
    const { location } = req.body;

    if (!location) {
      return res.status(400).json({
        message: "Location is required",
      });
    }

    if (location.type !== "Point") {
      return res.status(400).json({
        message: "Location type must be Point",
      });
    }

    const { coordinates } = location;

    if (
      !Array.isArray(coordinates) ||
      coordinates.length !== 2 ||
      typeof coordinates[0] !== "number" ||
      typeof coordinates[1] !== "number" ||
      !Number.isFinite(coordinates[0]) ||
      !Number.isFinite(coordinates[1]) ||
      coordinates[0] < -180 ||
      coordinates[0] > 180 ||
      coordinates[1] < -90 ||
      coordinates[1] > 90
    ) {
      return res.status(400).json({
        message: "Invalid coordinates",
      });
    }

    const technician = await User.findById(req.user.id);

    if (!technician) {
      return res.status(404).json({
        message: "Technician not found",
      });
    }

    technician.location = location;
    technician.locationUpdatedAt = new Date();

    await technician.save();

    return res.status(200).json({
      message: "Position updated successfully",
      location: technician.location,
      locationUpdatedAt: technician.locationUpdatedAt,
    });
  } catch (error) {
    next(error);
  }
}

export async function updateMyAvailability(req, res, next) {
  try {
    const { availability } = req.body;

    if (typeof availability !== "boolean") {
      return res.status(400).json({
        message: "Availability must be true or false",
      });
    }
    const technician = await User.findById(req.user.id);

    if (!technician) {
      return res.status(404).json({
        message: "Technician not found",
      });
    }

    technician.availability = availability;

    await technician.save();

    return res.status(200).json({
      message: "Availability updated successfully",
      availability: technician.availability,
    });
  } catch (error) {
    next(error);
  }
}
