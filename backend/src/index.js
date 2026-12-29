import dns from "node:dns";
dns.setServers(["8.8.8.8", "8.8.4.4"]);

import express from "express";
import cors from "cors";
import "dotenv/config";


import fs from "fs"; 
import path from "path";

//mw for auth 
import {clerkMiddleware} from "@clerk/express";

import clerkWebhook from "./webhooks/clerk.webhook.js";
import authRoutes from "./routes/auth.route.js";
import messageRoutes from "./routes/message.route.js";
import User from "./models/user.model.js"; 
import { connectDB } from "./lib/db.js";
import job from "./lib/cron.js";
import { app, server } from "./lib/socket.js";

const PORT = process.env.PORT; 
const FRONTEND_URL= process.env.FRONTEND_URL; 

const publicDir = path.join(process.cwd(), "public"); 

// it's important that we don't parse the webhook event data, it should be in the raw format
app.use("/api/webhooks/clerk", express.raw({ type: "application/json" }), clerkWebhook);

//some more mw 
app.use(express.json());//parse incoming data and put it into req.body
app.use(cors({origin : FRONTEND_URL, credentials : true}));
app.use(clerkMiddleware());

app.get("/health", (req, res) =>{
    res.status(200).json({ok  : true});
});

//routes
app.use("/api/auth", authRoutes);
app.use("/api/messages", messageRoutes);


// if the public directory exists, serve the static files
// this is for the production build
if (fs.existsSync(publicDir)) {
  app.use(express.static(publicDir));

  app.get("/{*any}", (req, res, next) => {
    res.sendFile(path.join(publicDir, "index.html"), (err) => next(err));
  });
}

server.listen(PORT, () => {
    connectDB();
    console.log("Server is up and listening on PORT :", PORT);

    if(process.env.NODE_ENV === "production")  job.start(); //start the cron job only in production
});