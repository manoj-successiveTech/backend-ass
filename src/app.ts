import express, { Request, Response } from "express";
import bodyParser from "body-parser";
import dotenv from "dotenv"; 
// import cookieParser from "cookie-parser" ;
import studentMiddleware from "./middleware/studentMiddleware";


const app = express();
const PORT = process.env.PORT || 4000;

dotenv.config();


//
app.use(bodyParser.json()); 
// app.use(cookieParser());

app.use(studentMiddleware);
app.get("")

app.get("/", (req: Request, res: Response) => {
  res.send("Welcome to Express Server — it's working fine!");
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});