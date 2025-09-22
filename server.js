import {v2 as cloudinary} from 'cloudinary';
import nodeCron from "node-cron";
import mongoose from 'mongoose';
import {config} from 'dotenv';
import StatsModel from './models/stats.js';
import app from './app.js';


config({
    path: './config/config.env'
})

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_NAME,
    api_key: process.env.CLOUDINARY_API,
    api_secret: process.env.CLOUDINARY_SECRET
});

nodeCron.schedule("0 0 0 1 * *", async () => {
    try {
        await StatsModel.create({});
    } catch (error) {
        console.log(error);
    }
});

const port = process.env.PORT || 4000;

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        app.listen(port, () => {
            console.log(`Server is running on port ${port}`);
            console.log("Database is connected successfully");
        })
    })
    .catch((err) => {
        console.log(err)
    });
