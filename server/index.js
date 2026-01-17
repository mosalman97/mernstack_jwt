import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const app = express();

const PORT = process.env.PORT || 3223;

app.use(cors());
app.use(express.json());

mongoose
	.connect(process.env.MONGODB_URL)
	.then((response) => {
		console.log("Database Connected Successfully!");
	})
	.catch((error) => {
		console.log("Database connection Error", error);
	});

app.post("/api/register", (req, res) => {
	console.log(req.body);
});

app.listen(PORT, () => {
	console.log(`server is running on port ${PORT}`);
});
