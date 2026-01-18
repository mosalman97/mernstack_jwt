import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
	const navigate = useNavigate();
	const [firstName, setFirstName] = useState("");
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");

	const handleSubmit = async (event) => {
		event.preventDefault();

		const response = await fetch("http://localhost:3222/api/register", {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify({ firstName, email, password }),
		});
		const data = await response.json();
		console.log(data, "++");
		if (data.status === "ok") {
			navigate("/login");
		}
	};
	return (
		<div>
			<h1>Registration</h1>
			<form onSubmit={handleSubmit}>
				<input
					type="text"
					placeholder="First Name"
					name="firstName"
					value={firstName}
					onChange={(e) => setFirstName(e.target.value)}
				/>
				<br />
				<input
					type="email"
					placeholder="Email"
					name="email"
					value={email}
					onChange={(e) => setEmail(e.target.value)}
				/>
				<br />
				<input
					type="password"
					placeholder="Password"
					name="password"
					value={password}
					onChange={(e) => setPassword(e.target.value)}
				/>
				<br />
				<button type="submit">Register</button>
			</form>
		</div>
	);
}

export default Register;
