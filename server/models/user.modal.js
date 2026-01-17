import mongoose from "mongoose";

const User = new mongoose.Schema(
	{
		firstname: {
			type: "string",
			required: true,
		},
		email: {
			type: "string",
			required: true,
		},
		password: {
			type: "string",
			required: true,
		},
		quote: { type: "string" },
	},
	{ collation: "user-data" }
);

const model = mongoose.model("UserData", User);

export default model;
