import express from "express";
import Router from "./routes";
import dbConfig from "../prisma/prisma.config";


const app = express();
const PORT = process.env.PORT || 8000;

app.use(express.json()); 
app.use(Router);

app.listen(PORT);