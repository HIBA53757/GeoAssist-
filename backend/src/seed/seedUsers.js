
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import connectDB from "../config/db.js";
import User from "../models/user.js";

dotenv.config();

export async function seedUsers() {
    try {
        await connectDB();

        // Hash passwords
        const hashedPassword = await bcrypt.hash("123456", 10);

        const users = [
            {
                name: "Client One",
                email: "client1@gmail.com",
                password: hashedPassword,
                role: "client"
            },
            {
                name: "Client Two",
                email: "client2@gmail.com",
                password: hashedPassword,
                role: "client"
            },
            {
                name: "Technician One",
                email: "tech1@gmail.com",
                password: hashedPassword,
                role: "technicien",
                availability: false
            },
            {
                name: "Technician Two",
                email: "tech2@gmail.com",
                password: hashedPassword,
                role: "technicien",
                availability: false
            }
        ];

        for (let i = 0; i < users.length; i++) {
            const existingUser = await User.findOne({
                email: users[i].email
            });

            if (!existingUser) {
                await User.create(users[i]);
                console.log(users[i].email + " created");
            } else {
                console.log(users[i].email + " already exists");
            }
        }

        console.log("Users seeded successfully");

    } catch (error) {
        console.log("Seeding error:", error.message);
    }
}

seedUsers();
