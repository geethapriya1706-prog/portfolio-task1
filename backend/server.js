const Project = require("./models/Project");
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

app.use(cors());

mongoose.connect("mongodb+srv://geetha:eBLfWSW6nTaB2q3U@cluster0.kf98vmh.mongodb.net/portfolioDB?appName=Cluster0")
.then(() => {
    console.log("MongoDB Connected");
})
.catch((err) => {
    console.log("MongoDB connection error:", err);
});

const projects = [
    {
        title: "Personal Portfolio Website",
        description: "A responsive portfolio website to showcase my skills and projects."
    },
    {
        title: "Donation Management System",
        description: "A web-based system to manage donations and donor records efficiently."
    },
    {
        title: "Smart Mood Detection App",
        description: "AI chatbot that detects mood and stress level."
    }
];

app.get("/projects", async (req, res) => {
    const projects = await Project.find();
    res.json(projects);
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});