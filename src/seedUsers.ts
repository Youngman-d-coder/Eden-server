import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import User from "./models/User";

dotenv.config();

const users = [
  { email: "sayhitonelson@gmail.com", password: "greatGODZILLA5469@", role: "Admin" },
  { email: "drawmemiah@gmail.com", password: "goodGOD3210@", role: "Artist" },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI || "");
    console.log("Connected to DB 🌿");

    for (const user of users) {
      const exists = await User.findOne({ email: user.email });
      if (exists) {
        console.log(`${user.email} already exists`);
        continue;
      }
      const hashed = await bcrypt.hash(user.password, 10);
      await User.create({ ...user, password: hashed });
      console.log(`Created: ${user.email}`);
    }

    console.log("✅ Seeding complete!");
    mongoose.disconnect();
  } catch (err) {
    console.error(err);
    mongoose.disconnect();
  }
}

seed();
