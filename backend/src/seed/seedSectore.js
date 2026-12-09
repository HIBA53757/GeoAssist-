
import dotenv from "dotenv";
import connectDB from "../config/db.js";
import Sector from "../models/sector.js";

dotenv.config();

export async function seedSectors() {
    try {
        await connectDB();

        const sectors = [
            {
                code: "NADOR",
                label: "Nador",
                active: true
            },
            {
                code: "OUJDA",
                label: "Oujda",
                active: true
            },
            {
                code: "BERKANE",
                label: "Berkane",
                active: true
            }
        ];

        for (let i = 0; i < sectors.length; i++) {
            const existingSector = await Sector.findOne({
                code: sectors[i].code
            });

            if (!existingSector) {
                await Sector.create(sectors[i]);
            } else {
                console.log(sectors[i].label + " already exists");
            }
        }

        console.log("Sectors seeded successfully");

    } catch (error) {
        console.log("Seeding error:", error.message);
    }
}

seedSectors();
