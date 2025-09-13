import mongoose from "mongoose";
import dotenv from "dotenv";
import Profile from "./models/Profile.js";

dotenv.config();

mongoose.connect(process.env.MONGO_URI).then(async () => {
  console.log("Connected to DB");

  await Profile.deleteMany(); // clear old data

  await Profile.create({
    name: "Tarun Ghawri",
    email: "tarun@example.com",
    education: "BCA",
    skills: ["JavaScript", "React", "Node.js", "MongoDB"],
    projects: [
      {
        title: "Chat App",
        description: "A real-time chat app using Socket.io",
        links: ["https://github.com/yourusername/chatapp"],
      },
      {
        title: "E-commerce Website",
        description: "MERN stack online store",
        links: ["https://github.com/yourusername/ecommerce"],
      },
    ],
    work: [
      {
        company: "App Planter",
        role: "Intern",
        duration: "2024-2025",
      },
    ],
    links: {
      github: "https://github.com/yourusername",
      linkedin: "https://linkedin.com/in/yourusername",
      portfolio: "https://yourportfolio.com",
    },
  });

  console.log("✅ Seed data inserted!");
  process.exit();
});
