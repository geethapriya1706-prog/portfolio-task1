const mongoose = require("mongoose");
const Project = require("./models/Project");

mongoose.connect("mongodb+srv://geetha:eBLfWSW6nTaB2q3U@cluster0.kf98vmh.mongodb.net/portfolioDB?appName=Cluster0");

const seedData = async () => {
    await Project.insertMany([
        {
            title: "Portfolio Website",
            description: "My personal portfolio project"
        },
        {
            title: "Donation System",
            description: "Manage donations efficiently"
        },
        {
            title: "Mood Detection App",
            description: "AI based mood detection"
        }
    ]);

    console.log("Data inserted successfully");
    mongoose.connection.close();
};

seedData();