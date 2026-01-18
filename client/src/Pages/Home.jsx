import React from "react";
export default function Home() {
	const handleLogout = () => {
		localStorage.removeItem("token");
		window.location.href = "/login";
	};
	return (
		<div style={styles.page}>
			{/* HERO */}
			<section style={styles.hero}>
				<div style={styles.heroContent}>
					<h1 style={styles.heroTitle}>Build Faster. Ship Better.</h1>
					<p style={styles.heroText}>
						A modern React platform to build scalable,
						production-ready applications without headaches.
					</p>

					<div style={styles.buttonGroup}>
						<button
							style={styles.primaryBtn}
							onClick={handleLogout}
						>
							Log Out
						</button>
						<button style={styles.secondaryBtn}>Live Demo</button>
					</div>
				</div>

				<img
					style={styles.heroImage}
					src="https://illustrations.popsy.co/gray/app-development.svg"
					alt="App Development"
				/>
			</section>

			{/* FEATURES */}
			<section style={styles.features}>
				<h2 style={styles.featuresTitle}>Why Choose Us</h2>

				<div style={styles.featureGrid}>
					<div style={styles.featureCard}>
						<h3>⚡ Fast Development</h3>
						<p>
							Optimized architecture for rapid development and
							scaling.
						</p>
					</div>

					<div style={styles.featureCard}>
						<h3>🔒 Secure by Default</h3>
						<p>Best practices baked in from day one.</p>
					</div>

					<div style={styles.featureCard}>
						<h3>📱 Mobile Ready</h3>
						<p>Fully responsive and mobile-first design.</p>
					</div>
				</div>
			</section>

			{/* CTA */}
			<section style={styles.cta}>
				<h2 style={styles.ctaTitle}>Ready to Build Something Real?</h2>
				<button style={styles.primaryBtn}>Start Now</button>
			</section>
		</div>
	);
}

const styles = {
	page: {
		fontFamily: "Inter, sans-serif",
		color: "#111",
	},

	hero: {
		display: "flex",
		justifyContent: "space-between",
		alignItems: "center",
		padding: "80px 10%",
		background: "linear-gradient(135deg, #f9f9f9, #ffffff)",
		flexWrap: "wrap",
		gap: "40px",
	},

	heroContent: {
		maxWidth: "500px",
	},

	heroTitle: {
		fontSize: "48px",
		marginBottom: "20px",
	},

	heroText: {
		fontSize: "18px",
		color: "#555",
		marginBottom: "30px",
	},

	buttonGroup: {
		display: "flex",
		gap: "15px",
	},

	primaryBtn: {
		padding: "12px 24px",
		borderRadius: "8px",
		border: "none",
		background: "#000",
		color: "#fff",
		fontSize: "16px",
		cursor: "pointer",
	},

	secondaryBtn: {
		padding: "12px 24px",
		borderRadius: "8px",
		border: "1px solid #000",
		background: "#fff",
		color: "#000",
		fontSize: "16px",
		cursor: "pointer",
	},

	heroImage: {
		width: "420px",
		maxWidth: "100%",
	},

	features: {
		padding: "80px 10%",
		textAlign: "center",
	},

	featuresTitle: {
		fontSize: "36px",
		marginBottom: "50px",
	},

	featureGrid: {
		display: "grid",
		gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
		gap: "30px",
	},

	featureCard: {
		padding: "30px",
		borderRadius: "12px",
		background: "#f8f8f8",
	},

	cta: {
		padding: "70px 10%",
		textAlign: "center",
		background: "#000",
		color: "#fff",
	},

	ctaTitle: {
		marginBottom: "25px",
		fontSize: "32px",
	},
};
