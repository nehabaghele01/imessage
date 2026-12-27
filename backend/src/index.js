import dns from "node:dns";
dns.setServers(["8.8.8.8", "8.8.4.4"]);

import express from "express";
import cors from "cors";
import "dotenv/config";

//mw for auth 
import {clerkMiddleware} from "@clerk/express";


import User from "./models/user.model.js";
import { connectDB } from "./lib/db.js";

const app = express();

const PORT = process.env.PORT; 
const FRONTEND_URL= process.env.FRONTEND_URL; 


//some more mw 
app.use(express.json());//parse incoming data and put it into req.body
app.use(cors({origin : FRONTEND_URL, credentials : true}));
app.use(clerkMiddleware());

app.get("/health", (req, res) =>{
    res.status(200).json({ok  : true});
});

app.listen(PORT, () => {
    connectDB();
    console.log("Server is up and listening on PORT :", PORT);
});