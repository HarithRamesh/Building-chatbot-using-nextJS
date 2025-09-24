import mongoose from "mongoose";

export async function connect() {
  mongoose
    .connect(process.env.MONGO_URL!)
    .then((conn) => {
      console.log("Database connected successfully", conn.connection.host);
    })
    .catch((err) => {
      console.log("Database connection failed", err);
    });
}
