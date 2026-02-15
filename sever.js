import express from "express"
import notesRouter from "./routes/noteRouter.js"
import mongoose from "mongoose";
import dotenv from "dotenv" 

dotenv.config();
const app = express();
const PORT = 4000


app.use(express.json()); //middleware to parse req json body 

app.use('/notes',notesRouter);

mongoose.connect(process.env.MONGO_URI);

app.listen(PORT, ()=>console.log(`app is listening on port ${PORT}`))

