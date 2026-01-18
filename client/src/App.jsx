import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Home from "./Pages/Home";
import ProductedRoutes from "./Routes/ProtectedRoutes";

const App = () => {
	return (
		<BrowserRouter>
			<Routes>
				<Route path="/login" element={<Login />} />
				<Route path="/register" element={<Register />} />
				<Route
					path="/home"
					element={
						<ProductedRoutes>
							<Home />
						</ProductedRoutes>
					}
				/>
			</Routes>
		</BrowserRouter>
	);
};

export default App;
