const express = require("express");
const app = express();
const mongoose = require("mongoose");
app.use(express.json());
require('dotenv').config();

const MONGODB_URI = process.env.MONGODB_URI

const dns = require('dns');
dns.setServers(["8.8.8.8", "8.8.4.4"]);

async function connectToDatabase() {
    try {
        await mongoose.connect(MONGODB_URI)
        console.log("Connecting to MOngoDB");
    } catch(error) {
        console.log("Error connecting to MOngoDB", error)
    }
};


const router = require("./src/routes/route");
app.use('/api', router);

const loggerMiddleware = require("./src/middlewares/middleware");
app.use(loggerMiddleware);



module.exports = { app, connectToDatabase };