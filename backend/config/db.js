import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        // Debug: Verificăm dacă MONGO_URI este definit
        if (!process.env.MONGO_URI) {
            throw new Error("Environment variable MONGO_URI is not defined.");
        }

        console.log("Attempting to connect to MongoDB...");
        console.log(`MongoDB URI: ${process.env.MONGO_URI}`); // Debug: Verificăm conținutul URI

        const conn = await mongoose.connect(process.env.MONGO_URI, {
            useNewUrlParser: true, // Asigură-te că folosești opțiunile moderne
            useUnifiedTopology: true, // Evită metodele vechi de conectare
        });

        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Error: ${error.message}`);
        
        // Debug suplimentar pentru autentificare
        if (error.name === "MongoServerError" && error.code === 18) {
            console.error("Authentication failed. Please check your username and password.");
        } else if (error.name === "MongoParseError") {
            console.error("Failed to parse the MongoDB URI. Ensure it is in the correct format.");
        }

        process.exit(1); // Terminăm procesul cu cod de eroare
    }
};
