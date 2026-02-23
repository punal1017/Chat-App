import express, { json } from "express"
import authRoutes from "./routes/auth.route.js"
import dotenv from "dotenv";
import { connectDb } from "./lib/db.js";

const app = express();
dotenv.config();

const PORT = process.env.PORT;
app.use(express.json())


app.use("/api/auth",authRoutes);

connectDb().then(() => {
  app.listen(PORT, () => {
    console.log("Server started on PORT " + PORT);
  });
});