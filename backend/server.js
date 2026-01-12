import express from "express";
import dotenv from "dotenv";
import events from "events";
import cors from "cors";
import { connectDB } from "./config/db.js";
import productRoutes from "./routes/product.route.js";

dotenv.config();
events.EventEmitter.defaultMaxListeners = 20;

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());            // Permite CORS
app.use(express.json());    // Permite parsarea JSON

app.get("/", (req, res) => {
  res.send("API is running...");
});

// Rute pentru produse
app.use("/api/products", productRoutes);

app.listen(PORT, async () => {
  try {
    await connectDB();
    console.log("Server started at http://localhost:" + PORT);
  } catch (error) {
    console.error("Failed to connect to MongoDB:", error.message);
  }
});
