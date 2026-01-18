import express, { json } from "express";
import cors from "cors";
import mongoose from "mongoose";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import bcrypt from "bcrypt";
import User from "./models/user.modal.js";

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

app.post("/api/login", async (req, res) => {
	const user = await User.findOne({
		email: req.body.email,
	});
	const isMatch = await bcrypt.compare(req.body.password, user.password);
	if (!isMatch) {
		return res.status(401).json({
			status: "error",
			message: "Invalid email or password",
		});
	}
	if (isMatch) {
		const token = jwt.sign(
			{
				name: user.name,
				email: req.body.email,
			},
			process.env.SECRET_KEY
		);
		return res.json({ status: "ok", user: token });
	} else {
		return res.json({ status: "error", user: false });
	}
});

app.post("/api/register", async (req, res) => {
	try {
		const { firstName, email, password } = req.body;
		if (!email || !password) {
			return res.status(400).json({
				status: "error",
				message: "Email and password required",
			});
		}
		const hashpassword = await bcrypt.hash(password, 12);
		await User.create({
			firstname: firstName,
			email,
			password: hashpassword,
		});
		res.json({ status: "OK" });
	} catch (error) {
		res.json({ status: "Error", Error: "duplicate email" });
	}
});
app.get("/api/quote", async (req, res) => {
	try {
		const token = req.headers["x-access-token"];
		try {
			const decoded = jwt.verify(token, process.env.SECRET_KEY);
			res.json({ status: "ok success", Data: "make your password" });
		} catch (error) {
			console.log(error, "Error");
			res.json({ status: "error", Error: "invalid token" });
		}

		res.json({ status: "OK" });
	} catch (error) {
		res.json({ status: "Error", Error: "duplicate email" });
	}
});

app.listen(PORT, () => {
	console.log(`server is running on port ${PORT}`);
});
